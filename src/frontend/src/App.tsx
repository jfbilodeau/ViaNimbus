import React from 'react';
import { useGame } from './lib/gameContext';
import { GameView } from './components/GameView';
import { StartScreen } from './components/StartScreen';
import './styles/App.css';

export const App = () => {
  const {
    gameState,
    initializeGame,
    advanceMonth,
    hireTeamMember,
    fireTeamMember,
    assignTeamMember,
    updateSolution
  } = useGame();

  // Dummy training function for now
  const handleTrainTeamMember = (memberId: string) => {
    // This would update team member skills
    console.log(`Training team member: ${memberId}`);
  };

  if (!gameState) {
    return <StartScreen onStartGame={initializeGame} />;
  }

  return (
    <div className="app">
      <GameView
        gameState={gameState}
        onAdvanceMonth={advanceMonth}
        onHireTeamMember={hireTeamMember}
        onFireTeamMember={fireTeamMember}
        onAssignTeamMember={assignTeamMember}
        onTrainTeamMember={handleTrainTeamMember}
        onUpdateSolution={updateSolution}
      />
    </div>
  );
};

export default App;
