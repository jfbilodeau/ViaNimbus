import React, { useState } from 'react';
import { GameState } from '../types/game';
import { GameDashboard } from './GameDashboard';
import { TeamMode } from './TeamMode';
import { ArchitectureMode } from './ArchitectureMode';
import { SolutionTeamMode } from './SolutionTeamMode';
import { EventsPanel } from './EventsPanel';
import '../styles/GameView.css';

interface GameViewProps {
  gameState: GameState;
  onAdvanceMonth: () => void;
  onHireTeamMember: (member: any) => void;
  onFireTeamMember: (memberId: string) => void;
  onAssignTeamMember: (memberId: string, task: string) => void;
  onTrainTeamMember: (memberId: string) => void;
  onUpdateSolution: (solution: any) => void;
}

type ViewMode = 'dashboard' | 'team' | 'solutions' | 'architecture' | 'solutions-team';

export const GameView: React.FC<GameViewProps> = ({
  gameState,
  onAdvanceMonth,
  onHireTeamMember,
  onFireTeamMember,
  onAssignTeamMember,
  onTrainTeamMember,
  onUpdateSolution
}) => {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [selectedSolutionId, setSelectedSolutionId] = useState(gameState.solutions[0]?.id || '');

  const selectedSolution = gameState.solutions.find(s => s.id === selectedSolutionId);

  return (
    <div className="game-view">
      <nav className="game-nav">
        <button
          className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentView('dashboard')}
        >
          Dashboard
        </button>
        <button
          className={`nav-btn ${currentView === 'solutions-team' ? 'active' : ''}`}
          onClick={() => setCurrentView('solutions-team')}
        >
          Solutions & Team
        </button>
        <button
          className={`nav-btn ${currentView === 'team' ? 'active' : ''}`}
          onClick={() => setCurrentView('team')}
        >
          Hiring
        </button>
        <button
          className={`nav-btn ${currentView === 'architecture' ? 'active' : ''}`}
          onClick={() => setCurrentView('architecture')}
        >
          Architecture
        </button>
      </nav>

      <div className="game-content">
        {currentView === 'dashboard' && (
          <div className="view-container">
            <GameDashboard
              month={gameState.month}
              year={gameState.year}
              budget={gameState.budget}
              monthlyRevenue={gameState.monthlyRevenue}
              onAdvanceMonth={onAdvanceMonth}
            />
            <EventsPanel events={gameState.currentEvents} />
          </div>
        )}

        {currentView === 'solutions-team' && (
          <div className="view-container">
            <div className="solutions-selector">
              <h3>Select Solution</h3>
              <div className="solution-tabs">
                {gameState.solutions.map(sol => (
                  <button
                    key={sol.id}
                    className={`solution-tab ${selectedSolutionId === sol.id ? 'active' : ''}`}
                    onClick={() => setSelectedSolutionId(sol.id)}
                  >
                    {sol.name}
                  </button>
                ))}
              </div>
            </div>
            {selectedSolution && (
              <SolutionTeamMode
                solution={selectedSolution}
                teamMembers={gameState.teamMembers}
                onAssignTeamMember={onAssignTeamMember}
                onTrain={onTrainTeamMember}
                onFire={onFireTeamMember}
              />
            )}
          </div>
        )}

        {currentView === 'team' && (
          <TeamMode
            teamMembers={gameState.teamMembers}
            budget={gameState.budget}
            onHire={onHireTeamMember}
            onFire={onFireTeamMember}
            onAssign={onAssignTeamMember}
            onTrain={onTrainTeamMember}
          />
        )}

        {currentView === 'architecture' && selectedSolution && (
          <ArchitectureMode
            solution={selectedSolution}
            onUpdate={onUpdateSolution}
          />
        )}
      </div>
    </div>
  );
};
