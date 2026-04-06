import {
  TaxPolicy,
  EconomyData,
  ResourcesData,
  BudgetAllocation,
  NationType,
  MediaData,
  LawData,
  ProjectData,
  MilitaryData,
  WarData,
  EnergyMix,
  EnergyPlant,
  ResourceItem,
} from "@/types/game";

/**
 * Calculates total budget revenue based on tax policy, economy, and resources.
 */
export function calculateBudgetRevenue(
  taxPolicy: TaxPolicy,
  economy: EconomyData,
  resources: ResourcesData,
  nation: NationType
): number {
  // GDP-based taxation
  const corporateTaxRevenue = nation.gdp * (taxPolicy.corporateTax || 0.24) * 0.15; // Simplified
  const personalTaxRevenue = nation.gdp * (economy.taxRate / 100) * 0.2;

  // Resource-based revenue (royalties)
  let resourceRevenue = 0;
  for (const key in resources) {
    const item = resources[key as keyof ResourcesData];
    resourceRevenue += item.production * 0.15; // 15% royalty on production value
  }

  // Other taxes
  const salesTaxRevenue = nation.gdp * (taxPolicy.salesTax || 0.06) * 0.3;

  return corporateTaxRevenue + personalTaxRevenue + resourceRevenue + salesTaxRevenue;
}

/**
 * Calculates total budget spending based on allocation and economy size.
 */
export function calculateBudgetSpending(
  budget: BudgetAllocation,
  _economy: EconomyData,
  nation: NationType
): number {
  const totalAllocation = Object.values(budget).reduce((a, b) => a + b, 0);
  const spendingMultiplier = nation.gdp * 0.25; // Government spending is ~25% of GDP

  return (totalAllocation / 100) * spendingMultiplier;
}

/**
 * Calculates nation happiness (0-100).
 */
export function calculateHappiness(
  _nation: NationType,
  economy: EconomyData,
  media: MediaData,
  _laws: LawData[],
  projects: ProjectData[]
): number {
  let happiness = 50; // Base level

  // Economic factors
  happiness += (economy.gdpGrowth > 0 ? 5 : -10);
  happiness -= economy.unemployment;
  happiness -= economy.inflation;

  // Media and Public Opinion
  happiness += (media.publicOpinion - 50) * 0.5;

  // Projects
  const completedProjects = projects.filter(p => p.status === "COMPLETED").length;
  happiness += completedProjects * 2;

  return Math.min(100, Math.max(0, happiness));
}

/**
 * Calculates nation stability (0-100).
 */
export function calculateStability(
  _nation: NationType,
  military: MilitaryData,
  happiness: number,
  corruption: number
): number {
  let stability = (happiness * 0.6) + (military.combatReadiness * 0.2);
  stability -= corruption * 0.5;

  return Math.min(100, Math.max(0, stability));
}

/**
 * Calculates diplomacy relation score factors.
 */
export function calculateDiplomacyFactors(
  nation: NationType,
  targetNation: NationType,
  tradeBalance: number,
  _events: Record<string, string | number | boolean>[]
): number {
  let score = 0;

  // Shared government type
  if (nation.governmentType === targetNation.governmentType) {
    score += 10;
  }

  // Economic ties
  score += Math.sign(tradeBalance) * 5;

  return score;
}

/**
 * Calculates energy production cost.
 */
export function calculateEnergyCost(
  _energy: EnergyMix,
  plants: EnergyPlant[]
): number {
  let totalCost = 0;
  plants.forEach(plant => {
    if (plant.status === "ACTIVE") {
      // Simplified cost per MW based on type
      const costPerMW = plant.type === "Nuclear" ? 100 : 50;
      totalCost += plant.capacity * costPerMW;
    }
  });
  return totalCost;
}

/**
 * Calculates years until resource depletion.
 */
export function calculateDepletion(resource: ResourceItem): number {
  if (resource.production <= 0) return 999;
  return Math.floor(resource.reserves / resource.production);
}

/**
 * Calculates military strength (0-100).
 */
export function calculateMilitaryStrength(
  military: MilitaryData,
  _wars: WarData[],
  _projects: ProjectData[]
): number {
  let strength = (military.personnel / 100000) * 10;
  strength += (military.airForce + military.navy) * 0.05;
  strength += military.cyberCapability * 0.2;
  strength += military.combatReadiness * 0.3;

  if (military.nuclearCapability) strength += 20;

  return Math.min(100, strength);
}
