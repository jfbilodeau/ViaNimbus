// Game domain models based on SPECS.md

export interface Complexity {
  dev: number;
  ops: number;
  automation: number;
  total: number;
}

export interface Requirement {
  id: string;
  description: string;
  dueDate: Date;
  complexity: Complexity;
}

export interface Codebase {
  maturity: number;
  bugs: number;
  technicalDebt: number;
  environment: number;
  automation: number;
  testing: number;
  dataIntegrity: number;
}

export interface Architecture {
  region: string; // Roma-Primus, Alexandria-Orientalis, etc.
  scale: number; // 1k, 10k, 100k, 1M users
  redundancy: number;
  monitoring: number;
  failover: number;
}

export interface EndUserGroup {
  region: string;
  userCount: number;
}

export interface Solution {
  id: string;
  name: string;
  description: string;
  requirements: Requirement[];
  codebase: Codebase;
  architecture: Architecture;
  endUsers: EndUserGroup[];
  satisfaction: number;
  monthlyDemand: number;
}

export interface TeamMemberSkills {
  dev: number;
  ops: number;
  dba: number;
  testing: number;
}

export interface TeamMember {
  id: string;
  name: string;
  salary: number;
  hiringCost: number;
  skills: TeamMemberSkills;
  state: "available" | "assigned" | "training" | "vacation";
  assignedTask?: string;
  face: number; // 1-5, representing face1.png to face5.png
}

export interface Region {
  name: string;
  description: string;
  latency: number;
  costMultiplier: number;
  reliability: number;
  risk: number;
}

export interface GameEvent {
  id: string;
  month: number;
  title: string;
  description: string;
  effects: {
    budgetDelta?: number;
    demandDelta?: number;
    incidentChance?: number;
    costDelta?: number;
  };
}

export interface GameState {
  gameId: string;
  month: number;
  year: number;
  budget: number;
  monthlyRevenue: number;
  solutions: Solution[];
  teamMembers: TeamMember[];
  currentEvents: GameEvent[];
  gameStarted: boolean;
}
