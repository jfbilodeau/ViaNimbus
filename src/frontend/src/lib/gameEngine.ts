import { Region, Solution, Codebase, Requirement } from '../types/game';

// Define cloud regions based on SPECS
export const REGIONS: Region[] = [
  {
    name: 'Roma-Primus',
    description: 'Primary region, seat of the Senate, lowest latency for central workloads',
    latency: 5,
    costMultiplier: 1.0,
    reliability: 0.99,
    risk: 0.05
  },
  {
    name: 'Alexandria-Orientalis',
    description: 'Scholarly and scientific hub, strong compute but higher political risk',
    latency: 15,
    costMultiplier: 1.1,
    reliability: 0.95,
    risk: 0.15
  },
  {
    name: 'Carthago-Occidentalis',
    description: 'Trade-heavy region with high throughput but moderate reliability',
    latency: 20,
    costMultiplier: 0.9,
    reliability: 0.92,
    risk: 0.10
  },
  {
    name: 'Athenae-Mediterranea',
    description: 'Balanced region with strong cultural institutions and moderate cost',
    latency: 12,
    costMultiplier: 0.95,
    reliability: 0.96,
    risk: 0.08
  },
  {
    name: 'Londinium-Ultima',
    description: 'Frontier region, high latency, low cost, high risk',
    latency: 40,
    costMultiplier: 0.6,
    reliability: 0.85,
    risk: 0.25
  }
];

export const GAME_EVENTS = [
  {
    title: 'A senator demands a new analytics dashboard before the next vote.',
    effects: { demandDelta: 5, costDelta: 100 }
  },
  {
    title: 'A barbarian incursion increases traffic to the Legionary Office.',
    effects: { demandDelta: 20 }
  },
  {
    title: 'A scribe accidentally deletes a production table.',
    effects: { incidentChance: 0.8 }
  },
  {
    title: 'The Oracle predicts high load next month — prepare scaling.',
    effects: { demandDelta: 30 }
  },
  {
    title: 'A corrupt provincial governor inflates cloud usage.',
    effects: { costDelta: 200 }
  },
  {
    title: 'A triumphal parade causes a massive spike in web traffic.',
    effects: { demandDelta: 40 }
  }
];

// Calculation functions
export const calculateDeploymentSuccess = (
  codebase: Codebase,
  requirement: Requirement
): number => {
  const opsScore = codebase.environment;
  
  if (opsScore <= 0) {
    return 0;
  }

  const denominator =
    (codebase.maturity / Math.max(requirement.complexity.dev, 1)) +
    (opsScore / Math.max(requirement.complexity.ops, 1)) +
    (codebase.automation / Math.max(requirement.complexity.automation, 1));

  const bugPenalty = (codebase.bugs + codebase.technicalDebt) / requirement.complexity.total;
  
  let success = codebase.testing / denominator - bugPenalty;
  success = Math.max(0, Math.min(100, success));
  
  return success;
};

export const calculateSatisfaction = (
  success: number,
  latency: number
): number => {
  return Math.max(0, Math.min(100, success - latency));
};

export const getRegionByName = (name: string): Region | undefined => {
  return REGIONS.find(r => r.name === name);
};

export const calculateMonthlyCloudCost = (
  solution: Solution,
  monthlyDemand: number
): number => {
  const region = getRegionByName(solution.architecture.region);
  if (!region) return 0;
  
  const baseCost = monthlyDemand * 0.1; // $0.10 per user per month
  return baseCost * region.costMultiplier;
};

export const calculateMonthlyRevenue = (
  satisfaction: number,
  monthlyDemand: number
): number => {
  // Revenue increases with satisfaction
  const satisfactionMultiplier = 0.5 + (satisfaction / 100) * 1.5;
  return monthlyDemand * 10 * satisfactionMultiplier; // $10 ARPU at 100% satisfaction
};

// Generate random events for a month
export const generateMonthlyEvents = (month: number): any[] => {
  const eventCount = Math.floor(Math.random() * 2) + 1; // 1-2 events per month
  const events = [];
  
  for (let i = 0; i < eventCount; i++) {
    const randomEvent = GAME_EVENTS[Math.floor(Math.random() * GAME_EVENTS.length)];
    events.push({
      id: `event-${month}-${i}`,
      month,
      title: randomEvent.title,
      description: randomEvent.title,
      effects: randomEvent.effects
    });
  }
  
  return events;
};
