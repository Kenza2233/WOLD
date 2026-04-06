export enum GovernmentType {
  DEMOCRACY = "DEMOCRACY",
  PRESIDENTIAL = "PRESIDENTIAL",
  PARLIAMENTARY = "PARLIAMENTARY",
  CONSTITUTIONAL_MONARCHY = "CONSTITUTIONAL_MONARCHY",
  AUTOCRACY = "AUTOCRACY",
  THEOCRACY = "THEOCRACY",
  MILITARY_JUNTA = "MILITARY_JUNTA",
}

export enum MinisterPersonality {
  FOX = "FOX",
  LION = "LION",
  OWL = "OWL",
  SHEEP = "SHEEP",
  WOLF = "WOLF",
}

export enum MinisterPortfolio {
  ECONOMY = "ECONOMY",
  DIPLOMACY = "DIPLOMACY",
  MILITARY = "MILITARY",
  INTELLIGENCE = "INTELLIGENCE",
  DOMESTIC = "DOMESTIC",
  RESOURCES = "RESOURCES",
  ENERGY = "ENERGY",
  TECHNOLOGY = "TECHNOLOGY",
  MEDIA = "MEDIA",
  LAW = "LAW",
}

export enum EnergyPlantStatus {
  BUILDING = "BUILDING",
  ACTIVE = "ACTIVE",
  DECOMMISSIONED = "DECOMMISSIONED",
}

export enum WarStatus {
  ACTIVE = "ACTIVE",
  CEASEFIRE = "CEASEFIRE",
  WON = "WON",
  LOST = "LOST",
}

export enum ProjectStatus {
  PROPOSED = "PROPOSED",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export enum EventCategory {
  ECONOMY = "ECONOMY",
  DIPLOMACY = "DIPLOMACY",
  MILITARY = "MILITARY",
  DOMESTIC = "DOMESTIC",
  ENERGY = "ENERGY",
  TECHNOLOGY = "TECHNOLOGY",
  MEDIA = "MEDIA",
}

export enum EventSeverity {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL",
}

export enum VictoryType {
  ECONOMIC = "ECONOMIC",
  DIPLOMATIC = "DIPLOMATIC",
  MILITARY = "MILITARY",
  TECHNOLOGICAL = "TECHNOLOGICAL",
}

export interface NationType {
  id: string;
  name: string;
  flag: string; // emoji
  continent: string;
  capitalCity: string;
  governmentType: GovernmentType;
  leaderTitle: string;
  population: number;
  gdp: number;
  gdpPerCapita: number;
  gdpGrowth: number;
  currency: string;
  currencyValue: number;
}

export interface NationStats {
  happiness: number; // 0-100
  stability: number; // 0-100
  militaryPower: number; // 0-100
  techLevel: number; // 0-100
  education: number; // 0-100
  healthcare: number; // 0-100
  infrastructure: number; // 0-100
  corruption: number; // 0-100
  internationalInfluence: number; // 0-100
}

export interface EconomyData {
  revenue: number;
  spending: number;
  debt: number;
  deficit: number;
  inflation: number;
  unemployment: number;
  taxRate: number; // personal average
  corporateTax: number;
  gdpGrowth: number;
  creditRating: string; // e.g., "BBB+"
  tradeBalance: number;
  fdiInflow: number;
  foreignReserves: number;
}

export interface BudgetAllocation {
  emolumen: number;
  education: number;
  healthcare: number;
  defense: number;
  infrastructure: number;
  security: number;
  economy: number;
  agriculture: number;
  debtService: number;
  contingency: number;
}

export interface TaxPolicy {
  brackets: { min: number; max: number; rate: number }[];
  corporateTax?: number | null;
  salesTax?: number | null;
  propertyTax?: number | null;
  carbonTax?: number | null;
  wealthTax?: number | null;
  sugarTax?: number | null;
}

export interface ResourceItem {
  reserves: number;
  production: number; // per year
  depletionYears: number; // calculated
}

export interface ResourcesData {
  oil: ResourceItem;
  naturalGas: ResourceItem;
  coal: ResourceItem;
  uranium: ResourceItem;
  rareEarth: ResourceItem;
  lithium: ResourceItem;
  copper: ResourceItem;
  gold: ResourceItem;
  iron: ResourceItem;
  timber: ResourceItem;
  fish: ResourceItem;
  agriculturalLand: ResourceItem;
  freshWater: ResourceItem;
}

export interface EnergyMix {
  oil: number; // percentage 0-100
  coal: number;
  naturalGas: number;
  hydro: number;
  nuclear: number;
  solar: number;
  wind: number;
  biomass: number;
  geothermal: number;
  totalCapacity: number; // MW
  peakDemand: number; // MW
  renewablePercentage: number;
  carbonIntensity: number;
}

export interface MilitaryData {
  personnel: number;
  reserves: number;
  budget: number;
  airForce: number; // count
  navy: number; // count
  cyberCapability: number; // 0-100
  intelligenceLevel: number; // 0-100
  nuclearCapability: boolean;
  nuclearWarheads: number;
  combatReadiness: number; // 0-100
}

export type DiplomacyData = Record<string, number>; // nationId -> relation score (-100 to +100)

export interface MinisterData {
  id: string;
  name: string;
  portfolio: MinisterPortfolio;
  personality: MinisterPersonality;
  stats: {
    intelligence: number;
    integrity: number;
    loyalty: number;
    charisma: number;
  };
  hasScandal: boolean;
  scandalType: string | null;
}

export interface LeaderData {
  name: string;
  title: string;
  skills: string[]; // array of skill IDs
  popularity: number; // 0-100
  legitimacy: number; // 0-100
}

export interface EnergyPlant {
  id: string;
  type: string;
  capacity: number; // MW
  buildYear: number;
  status: EnergyPlantStatus;
  buildCost: number;
  buildTimeRemaining: number;
}

export interface ProjectData {
  id: string;
  name: string;
  type: string;
  cost: number;
  totalCost: number;
  turnsRemaining: number;
  benefit: string;
  status: ProjectStatus;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  severity: EventSeverity;
  choices: {
    text: string;
    effects: Record<string, number | string | boolean>;
    prdChance: number;
  }[];
  chosenOption: number | null;
}

export interface WarData {
  id: string;
  targetNationId: string;
  status: WarStatus;
  turnsActive: number;
  casualties: number;
  cost: number;
  territoryGained: number;
}

export interface AIData {
  chipLevel: number; // 0-5
  chipProgress: number; // 0-100 towards next level
  aiScore: number; // 0-100
  stemGraduates: number;
  brainDrainRate: number;
  talentAttraction: number;
}

export interface MediaData {
  stateMediaReach: number;
  independentPressReach: number;
  socialMediaReach: number;
  foreignMediaReach: number;
  publicOpinion: number; // 0-100
  mediaTrust: number; // 0-100
  controlLevel: number; // 0-100
}

export interface LawData {
  id: string;
  title: string;
  category: string;
  description: string;
  effects: Record<string, number | string | boolean>;
  passedTurn: number;
  supportLevel: number;
}

export interface ElectionData {
  turnsUntilElection: number;
  lastResult: number;
  opponentName: string;
  promises: string[];
  campaignSpent: number;
}

export interface AdminData {
  isAdmin: boolean;
  godMode: boolean;
  freeBuild: boolean;
  auditLog: string[];
}

export interface GameState {
  turn: number;
  year: number;
  month: number;
  selectedNationId: string;
  nations: NationType[];
  leader: LeaderData;
  cabinet: MinisterData[];
  economy: EconomyData;
  budget: BudgetAllocation;
  taxPolicy: TaxPolicy;
  resources: ResourcesData;
  energy: EnergyMix;
  energyPlants: EnergyPlant[];
  military: MilitaryData;
  diplomacy: DiplomacyData;
  happiness: number;
  stability: number;
  internationalReputation: number;
  corruptionIndex: number;
  events: GameEvent[];
  activeWars: WarData[];
  projects: ProjectData[];
  ai: AIData;
  media: MediaData;
  laws: LawData[];
  election: ElectionData;
  achievements: string[];
  gameLog: string[];
  admin: AdminData;
  gameOver: boolean;
  gameOverReason: string | null;
  victoryType: VictoryType | null;
  prdCounters: Record<string, number>;
  skillEffects: Record<string, number>;
}
