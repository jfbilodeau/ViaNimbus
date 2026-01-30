import React, { createContext, useContext, useState, ReactNode } from 'react';
import { GameState, Solution, TeamMember } from '../types/game';
import { generateMonthlyEvents, calculateMonthlyRevenue, calculateMonthlyCloudCost } from './gameEngine';

interface GameContextType {
  gameState: GameState | null;
  initializeGame: () => void;
  advanceMonth: () => void;
  hireTeamMember: (member: TeamMember) => void;
  fireTeamMember: (memberId: string) => void;
  assignTeamMember: (memberId: string, task: string) => void;
  updateSolution: (solution: Solution) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState | null>(null);

  const createInitialSolution = (): Solution => {
    return {
      id: 'sol-1',
      name: 'Imperial Census System',
      description: 'A cloud platform for managing the census across the Republic',
      requirements: [
        {
          id: 'req-1',
          description: 'Implement census data collection module',
          dueDate: new Date('2026-03-01'),
          complexity: { dev: 20, ops: 10, automation: 10, total: 40 }
        },
        {
          id: 'req-2',
          description: 'Deploy analytics dashboard for Senate',
          dueDate: new Date('2026-02-01'),
          complexity: { dev: 15, ops: 5, automation: 5, total: 25 }
        }
      ],
      codebase: {
        maturity: 30,
        bugs: 15,
        technicalDebt: 20,
        environment: 25,
        automation: 20,
        testing: 10,
        dataIntegrity: 35
      },
      architecture: {
        region: 'Roma-Primus',
        scale: 10000,
        redundancy: 0,
        monitoring: 0,
        failover: 0
      },
      endUsers: [
        { region: 'Roma-Primus', userCount: 2000 },
        { region: 'Athenae-Mediterranea', userCount: 500 }
      ],
      satisfaction: 50,
      monthlyDemand: 2500
    };
  };

  const initializeGame = () => {
    const newState: GameState = {
      gameId: `game-${Date.now()}`,
      month: 1,
      year: -200,
      budget: 10000,
      monthlyRevenue: 0,
      solutions: [createInitialSolution()],
      teamMembers: [],
      currentEvents: generateMonthlyEvents(1),
      gameStarted: false
    };

    setGameState(newState);
  };

  const advanceMonth = () => {
    if (!gameState) return;

    setGameState(prev => {
      if (!prev) return prev;

      const nextMonth = prev.month + 1;
      const nextYear = nextMonth > 12 ? prev.year + 1 : prev.year;
      const adjustedMonth = nextMonth > 12 ? 1 : nextMonth;

      // Calculate new satisfaction and revenue
      let newBudget = prev.budget;
      let totalRevenue = 0;

      const updatedSolutions = prev.solutions.map(sol => {
        const monthlyRevenue = calculateMonthlyRevenue(sol.satisfaction, sol.monthlyDemand);
        const monthlyCost = calculateMonthlyCloudCost(sol, sol.monthlyDemand);
        const teamSalaryCost = prev.teamMembers.reduce((sum, m) => sum + m.salary, 0);
        
        totalRevenue += monthlyRevenue;
        newBudget += monthlyRevenue - monthlyCost - teamSalaryCost;

        return sol;
      });

      return {
        ...prev,
        month: adjustedMonth,
        year: nextYear,
        budget: Math.max(0, newBudget),
        monthlyRevenue: totalRevenue,
        solutions: updatedSolutions,
        currentEvents: generateMonthlyEvents(adjustedMonth)
      };
    });
  };

  const hireTeamMember = (member: TeamMember) => {
    if (!gameState) return;

    setGameState(prev => {
      if (!prev) return prev;
      
      const newBudget = prev.budget - member.hiringCost;
      if (newBudget < 0) return prev;

      return {
        ...prev,
        budget: newBudget,
        teamMembers: [...prev.teamMembers, member]
      };
    });
  };

  const fireTeamMember = (memberId: string) => {
    if (!gameState) return;

    setGameState(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        teamMembers: prev.teamMembers.filter(m => m.id !== memberId)
      };
    });
  };

  const assignTeamMember = (memberId: string, task: string) => {
    if (!gameState) return;

    setGameState(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        teamMembers: prev.teamMembers.map(m =>
          m.id === memberId
            ? { ...m, state: 'assigned', assignedTask: task }
            : m
        )
      };
    });
  };

  const updateSolution = (solution: Solution) => {
    if (!gameState) return;

    setGameState(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        solutions: prev.solutions.map(s =>
          s.id === solution.id ? solution : s
        )
      };
    });
  };

  const value: GameContextType = {
    gameState,
    initializeGame,
    advanceMonth,
    hireTeamMember,
    fireTeamMember,
    assignTeamMember,
    updateSolution
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};
