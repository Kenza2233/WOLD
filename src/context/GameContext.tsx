"use client";

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import {
  GameState,
  GovernmentType,
  MinisterPersonality,
  MinisterPortfolio,
  EnergyPlantStatus,
} from "@/types/game";

const STORAGE_KEY = "sovereign-save";

const initialState: GameState = createInitialState();

export function createInitialState(): GameState {
  return {
    turn: 1,
    year: 2025,
    month: 1,
    selectedNationId: "nation-001",
    nations: [
      {
        id: "nation-001",
        name: "United Republic",
        flag: "🇲🇾",
        continent: "Southeast Asia",
        capitalCity: "Metropolis",
        governmentType: GovernmentType.PARLIAMENTARY,
        leaderTitle: "Prime Minister",
        population: 34000000,
        gdp: 450000000000,
        gdpPerCapita: 13235,
        gdpGrowth: 4.5,
        currency: "Ringgit",
        currencyValue: 4.7,
      },
    ],
    leader: {
      name: "Alex Sterling",
      title: "Prime Minister",
      skills: ["SKILL_DIPLOMACY_1", "SKILL_ECONOMY_1"],
      popularity: 65,
      legitimacy: 100,
    },
    cabinet: [
      {
        id: "min-001",
        name: "Sarah Chen",
        portfolio: MinisterPortfolio.ECONOMY,
        personality: MinisterPersonality.OWL,
        stats: { intelligence: 85, integrity: 90, loyalty: 80, charisma: 70 },
        hasScandal: false,
        scandalType: null,
      },
    ],
    economy: {
      revenue: 100000000000,
      spending: 95000000000,
      debt: 250000000000,
      deficit: -5000000000,
      inflation: 2.1,
      unemployment: 3.4,
      taxRate: 20,
      corporateTax: 24,
      gdpGrowth: 4.5,
      creditRating: "A-",
      tradeBalance: 12000000000,
      fdiInflow: 8000000000,
      foreignReserves: 110000000000,
    },
    budget: {
      emolumen: 30,
      education: 20,
      healthcare: 15,
      defense: 10,
      infrastructure: 10,
      security: 5,
      economy: 5,
      agriculture: 2,
      debtService: 2,
      contingency: 1,
    },
    taxPolicy: {
      brackets: [
        { min: 0, max: 5000, rate: 0 },
        { min: 5001, max: 20000, rate: 10 },
        { min: 20001, max: 100000, rate: 20 },
      ],
      corporateTax: 24,
      salesTax: 6,
    },
    resources: {
      oil: { reserves: 1000000, production: 50000, depletionYears: 20 },
      naturalGas: { reserves: 5000000, production: 200000, depletionYears: 25 },
      coal: { reserves: 10000000, production: 100000, depletionYears: 100 },
      uranium: { reserves: 5000, production: 100, depletionYears: 50 },
      rareEarth: { reserves: 1000, production: 50, depletionYears: 20 },
      lithium: { reserves: 2000, production: 100, depletionYears: 20 },
      copper: { reserves: 500000, production: 20000, depletionYears: 25 },
      gold: { reserves: 500, production: 10, depletionYears: 50 },
      iron: { reserves: 1000000, production: 50000, depletionYears: 20 },
      timber: { reserves: 100000, production: 5000, depletionYears: 20 },
      fish: { reserves: 50000, production: 5000, depletionYears: 10 },
      agriculturalLand: { reserves: 10000, production: 100, depletionYears: 100 },
      freshWater: { reserves: 1000000, production: 10000, depletionYears: 100 },
    },
    energy: {
      oil: 20,
      coal: 30,
      naturalGas: 30,
      hydro: 10,
      nuclear: 0,
      solar: 5,
      wind: 3,
      biomass: 1,
      geothermal: 1,
      totalCapacity: 25000,
      peakDemand: 22000,
      renewablePercentage: 20,
      carbonIntensity: 450,
    },
    energyPlants: [
      {
        id: "plant-001",
        type: "Gas",
        capacity: 2000,
        buildYear: 2010,
        status: EnergyPlantStatus.ACTIVE,
        buildCost: 500000000,
        buildTimeRemaining: 0,
      },
    ],
    military: {
      personnel: 150000,
      reserves: 300000,
      budget: 15000000000,
      airForce: 120,
      navy: 80,
      cyberCapability: 45,
      intelligenceLevel: 60,
      nuclearCapability: false,
      nuclearWarheads: 0,
      combatReadiness: 85,
    },
    diplomacy: {
      "nation-002": 50,
      "nation-003": -10,
    },
    happiness: 72,
    stability: 88,
    internationalReputation: 65,
    corruptionIndex: 35,
    events: [],
    activeWars: [],
    projects: [],
    ai: {
      chipLevel: 1,
      chipProgress: 10,
      aiScore: 25,
      stemGraduates: 50000,
      brainDrainRate: 5,
      talentAttraction: 10,
    },
    media: {
      stateMediaReach: 40,
      independentPressReach: 30,
      socialMediaReach: 80,
      foreignMediaReach: 20,
      publicOpinion: 68,
      mediaTrust: 55,
      controlLevel: 20,
    },
    laws: [
      {
        id: "law-001",
        title: "Minimum Wage Act",
        category: "Economy",
        description: "Sets the minimum legal hourly wage.",
        effects: {},
        passedTurn: 0,
        supportLevel: 75,
      },
    ],
    election: {
      turnsUntilElection: 48,
      lastResult: 52.4,
      opponentName: "Jameson Grey",
      promises: ["Economic Growth", "Healthcare Reform"],
      campaignSpent: 0,
    },
    achievements: [],
    gameLog: ["Welcome, Prime Minister. Your term begins now."],
    admin: {
      isAdmin: false,
      godMode: false,
      freeBuild: false,
      auditLog: [],
    },
    gameOver: false,
    gameOverReason: null,
    victoryType: null,
    prdCounters: {},
    skillEffects: {},
  };
}

type GameAction =
  | { type: "NEXT_TURN" }
  | { type: "UPDATE_BUDGET"; payload: Partial<GameState["budget"]> }
  | { type: "UPDATE_TAX_POLICY"; payload: Partial<GameState["taxPolicy"]> }
  | { type: "SET_NATION_ID"; payload: string }
  | { type: "UPDATE_PRD_COUNTER"; payload: { eventId: string; counter: number } }
  | { type: "LOAD_GAME"; payload: GameState }
  | { type: "RESET_GAME" };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "NEXT_TURN": {
      const nextMonth = state.month === 12 ? 1 : state.month + 1;
      const nextYear = state.month === 12 ? state.year + 1 : state.year;
      return {
        ...state,
        turn: state.turn + 1,
        month: nextMonth,
        year: nextYear,
        gameLog: [`Turn ${state.turn + 1}: Month ${nextMonth}, Year ${nextYear}`, ...state.gameLog],
      };
    }
    case "UPDATE_BUDGET":
      return { ...state, budget: { ...state.budget, ...action.payload } };
    case "UPDATE_TAX_POLICY":
      return { ...state, taxPolicy: { ...state.taxPolicy, ...action.payload } };
    case "SET_NATION_ID":
      return { ...state, selectedNationId: action.payload };
    case "UPDATE_PRD_COUNTER":
      return {
        ...state,
        prdCounters: {
          ...state.prdCounters,
          [action.payload.eventId]: action.payload.counter,
        },
      };
    case "LOAD_GAME":
      return action.payload;
    case "RESET_GAME":
      return createInitialState();
    default:
      return state;
  }
}

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
} | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Load game on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: "LOAD_GAME", payload: parsed });
      } catch (e) {
        console.error("Failed to load game", e);
      }
    }
  }, []);

  // Auto-save on state change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
