/**
 * PRD Modifiers interface for influencing base chances.
 */
export interface PRDModifiers {
  techLevel?: number;
  skillBonus?: number;
  difficultyMultiplier?: number;
  statModifier?: number;
  wealthBonus?: number;
  resourceBonus?: number;
  condition?: boolean;
}

/**
 * PRD Result interface for returning detailed check information.
 */
export interface PRDResult {
  success: boolean;
  effectiveChance: number;
  counter: number;
  roll: number;
  eventId: string;
}

/**
 * Predefined PRD event IDs.
 */
export const PRD_EVENTS = {
  EARTHQUAKE: 'disaster_earthquake',
  TSUNAMI: 'disaster_tsunami',
  FLOOD: 'disaster_flood',
  DROUGHT: 'disaster_drought',
  WILDFIRE: 'disaster_wildfire',
  TYPHOON: 'disaster_typhoon',
  VOLCANO: 'disaster_volcano',
  STOCK_CRASH: 'econ_stock_crash',
  CURRENCY_CRISIS: 'econ_currency_crisis',
  TRADE_BOOM: 'econ_trade_boom',
  FDI_SURGE: 'econ_fdi_surge',
  RECESSION: 'econ_recession',
  MINISTER_SCANDAL: 'pol_minister_scandal',
  PROTEST: 'pol_protest',
  OPPOSITION_CHALLENGE: 'pol_opposition',
  CORRUPTION_EXPOSE: 'pol_corruption_expose',
  COUP_ATTEMPT: 'pol_coup',
  ASSASSINATION: 'pol_assassination',
  BORDER_SKIRMISH: 'mil_border_skirmish',
  TERRORIST_ATTACK: 'mil_terrorism',
  CYBER_INTRUSION: 'mil_cyber_attack',
  NUCLEAR_INCIDENT: 'mil_nuclear_incident',
  DISEASE_OUTBREAK: 'health_outbreak',
  PANDEMIC_WARNING: 'health_pandemic',
  HOSPITAL_CRISIS: 'health_hospital',
  ALLY_REQUEST: 'dip_ally_request',
  SANCTIONS_RECEIVED: 'dip_sanctions',
  UN_RESOLUTION: 'dip_un_resolution',
  REFUGEE_CRISIS: 'dip_refugee',
  CHIP_SHORTAGE: 'tech_chip_shortage',
  TECH_BREAKTHROUGH: 'tech_breakthrough',
  AI_MILESTONE: 'tech_ai_milestone',
  CYBER_ATTACK: 'tech_cyber_attack',
  OIL_PRICE_SPIKE: 'res_oil_spike',
  FOOD_SHORTAGE: 'res_food_shortage',
  RESOURCE_DISCOVERY: 'res_discovery',
  DEPLETION_WARNING: 'res_depletion',
  BLACKOUT: 'energy_blackout',
  OIL_SPILL: 'energy_oil_spill',
  NUCLEAR_MELTDOWN: 'energy_nuclear',
  SPY_SUCCESS: 'spy_success_',
  COUNTER_SPY: 'spy_counter_',
  ELECTION_UPSET: 'election_upset',
  COALITION_CRISIS: 'election_coalition',
};

/**
 * Pseudo-Random Distribution Engine for sovereign-game.
 */
export class PRDEngine {
  private counters: Map<string, number> = new Map();
  private history: Map<string, boolean[]> = new Map();
  private readonly C = 0.3; // Scaling constant

  /**
   * Performs a PRD check for a given event.
   */
  check(eventId: string, baseChance: number, modifiers?: PRDModifiers): PRDResult {
    const counter = this.getCounter(eventId);
    const effectiveChance = this.getEffectiveChance(eventId, baseChance, modifiers);
    const roll = Math.random();
    const success = roll < effectiveChance;

    if (success) {
      this.resetCounter(eventId);
    } else {
      this.counters.set(eventId, counter + 1);
    }

    // Update history
    const eventHistory = this.getHistory(eventId);
    eventHistory.push(success);
    if (eventHistory.length > 50) eventHistory.shift(); // Keep last 50
    this.history.set(eventId, eventHistory);

    return {
      success,
      effectiveChance,
      counter: success ? 0 : counter + 1,
      roll,
      eventId,
    };
  }

  /**
   * Gets the current counter for an event.
   */
  getCounter(eventId: string): number {
    return this.counters.get(eventId) || 0;
  }

  /**
   * Calculates the current effective chance with modifiers and counter.
   */
  getEffectiveChance(eventId: string, baseChance: number, modifiers?: PRDModifiers): number {
    let modifiedBase = baseChance;

    if (modifiers?.wealthBonus) modifiedBase += modifiers.wealthBonus;
    if (modifiers?.resourceBonus) modifiedBase += modifiers.resourceBonus;
    if (modifiers?.techLevel) modifiedBase += modifiers.techLevel * 0.01;
    if (modifiers?.skillBonus) modifiedBase += modifiers.skillBonus * 0.01;
    if (modifiers?.statModifier) modifiedBase += modifiers.statModifier;

    const counter = this.getCounter(eventId);
    const effective = modifiedBase * (1 + this.C * counter);

    return Math.min(0.95, effective);
  }

  /**
   * Resets the counter for a specific event.
   */
  resetCounter(eventId: string): void {
    this.counters.set(eventId, 0);
  }

  /**
   * Resets all counters.
   */
  resetAll(): void {
    this.counters.clear();
  }

  /**
   * Forces the result of the next check for an event (utility).
   */
  forceNext(eventId: string, result: boolean): void {
    // Basic implementation: set counter to a value that makes next check likely/unlikely
    // but better would be an internal 'forced' map. For now we just use counters.
    if (result) {
      this.counters.set(eventId, 100); // Practically guaranteed success
    } else {
      this.resetCounter(eventId); // Minimum chance
    }
  }

  /**
   * Gets the check history for an event.
   */
  getHistory(eventId: string): boolean[] {
    return this.history.get(eventId) || [];
  }

  /**
   * Serializes current counters for saving.
   */
  serialize(): Record<string, number> {
    const data: Record<string, number> = {};
    this.counters.forEach((value, key) => {
      data[key] = value;
    });
    return data;
  }

  /**
   * Deserializes counters from saved data.
   */
  deserialize(data: Record<string, number>): void {
    this.counters = new Map(Object.entries(data));
  }
}

/**
 * Creates a new PRDEngine instance.
 */
export function createPRDEngine(): PRDEngine {
  return new PRDEngine();
}

/**
 * Functional version of PRD check.
 */
export function prdCheck(baseChance: number, counter: number, modifiers?: PRDModifiers): boolean {
  let modifiedBase = baseChance;
  if (modifiers?.wealthBonus) modifiedBase += modifiers.wealthBonus;
  if (modifiers?.resourceBonus) modifiedBase += modifiers.resourceBonus;
  if (modifiers?.statModifier) modifiedBase += modifiers.statModifier;

  const effective = Math.min(0.95, modifiedBase * (1 + 0.3 * counter));
  return Math.random() < effective;
}

/**
 * Calculates average attempts before success for a given base chance.
 */
export function prdExpectedAttempts(baseChance: number): number {
  if (baseChance <= 0) return Infinity;
  return 1 / (baseChance * 1.2);
}

/**
 * Calculates worst-case streak.
 */
export function prdMaxStreak(baseChance: number): number {
  if (baseChance <= 0) return Infinity;
  return Math.ceil((0.95 / baseChance - 1) / 0.3);
}
