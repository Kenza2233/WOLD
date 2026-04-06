"use client";

import { useMemo, useCallback } from "react";
import { useGame } from "@/context/GameContext";
import { createPRDEngine, PRDModifiers, PRDResult, PRD_EVENTS } from "@/engine/prd";

/**
 * Custom hook for interacting with the PRD Engine and global game state.
 */
export function usePRD() {
  const { state, dispatch } = useGame();

  // Initialize engine with counters from global state
  const engine = useMemo(() => {
    const e = createPRDEngine();
    e.deserialize(state.prdCounters);
    return e;
  }, [state.prdCounters]);

  /**
   * Automatically calculates wealth and resource bonuses for current nation.
   */
  const getNationModifiers = useCallback((): PRDModifiers => {
    const nation = state.nations.find(n => n.id === state.selectedNationId);
    if (!nation) return {};

    const isWealthy = nation.gdp >= 1000000000000; // $1 Trillion

    // Check for "abundant" resources - simplified logic:
    // at least 3 resources with > 50 years depletion
    const abundantResources = Object.values(state.resources).filter(
      r => r.depletionYears > 50
    ).length >= 3;

    const hasAdvantage = isWealthy && abundantResources;

    return {
      wealthBonus: hasAdvantage ? 0.03 : 0, // Base boom bonus
      resourceBonus: hasAdvantage ? 0.08 : 0, // Resource discovery bonus
      techLevel: state.ai.chipLevel,
      skillBonus: state.leader.skills.length * 2, // Example scaling
    };
  }, [state.nations, state.selectedNationId, state.resources, state.ai.chipLevel, state.leader.skills.length]);

  /**
   * Enhanced check that applies automatic bonuses based on event category.
   */
  const check = useCallback((eventId: string, baseChance: number, manualModifiers?: PRDModifiers): PRDResult => {
    const nationModifiers = getNationModifiers();
    const finalModifiers: PRDModifiers = { ...nationModifiers, ...manualModifiers };

    // Apply specific advantage bonuses based on prompt requirements
    if (nationModifiers.wealthBonus! > 0) {
       if (eventId === PRD_EVENTS.TECH_BREAKTHROUGH || eventId === PRD_EVENTS.AI_MILESTONE) {
         finalModifiers.techLevel = (finalModifiers.techLevel || 0) + 5; // Representing +5% base
       }
       if (eventId === PRD_EVENTS.RESOURCE_DISCOVERY) {
         finalModifiers.resourceBonus = (finalModifiers.resourceBonus || 0) + 0.08;
       }
       if (eventId === PRD_EVENTS.TRADE_BOOM || eventId === PRD_EVENTS.FDI_SURGE) {
         finalModifiers.wealthBonus = (finalModifiers.wealthBonus || 0) + 0.03;
       }
       if (eventId.startsWith('dip_')) {
         finalModifiers.statModifier = (finalModifiers.statModifier || 0) + 0.05;
       }
    }

    const result = engine.check(eventId, baseChance, finalModifiers);

    // Sync back to global state
    dispatch({
      type: "UPDATE_PRD_COUNTER",
      payload: { eventId, counter: result.counter }
    });

    return result;
  }, [engine, getNationModifiers, dispatch]);

  return {
    check,
    getCounter: useCallback((eventId: string) => engine.getCounter(eventId), [engine]),
    getEffectiveChance: useCallback((eventId: string, baseChance: number, modifiers?: PRDModifiers) =>
      engine.getEffectiveChance(eventId, baseChance, modifiers), [engine]),
    PRD_EVENTS,
  };
}
