import React, { useState } from 'react';
import '../styles/StartScreen.css';

interface StartScreenProps {
  onStartGame: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStartGame }) => {
  const [playerName, setPlayerName] = useState('Caius');

  return (
    <div className="start-screen">
      <div className="start-container">
        <div className="start-header">
          <img src="/images/logo.png" alt="ViaNimbus Logo" className="logo" />
          <p className="subtitle">Praefectus Nubium — The Prefect of the Clouds</p>
          <p className="tagline">Cloud infrastructure management meets Roman statecraft</p>
        </div>

        <div className="start-description">
          <h2>Welcome to the Roman Republic</h2>
          <p>
            Imagine a world where the Roman Republic has discovered <em>nubes computatrum</em> — cloud computing — centuries ahead of schedule.
          </p>
          <p>
            You, the player, are the <strong>Praefectus Nubium</strong> — responsible for designing, deploying, and maintaining the empire's digital infrastructure.
          </p>
        </div>

        <div className="game-rules">
          <h3>Your Mission</h3>
          <ul>
            <li>Manage cloud solutions across five regions of the Republic</li>
            <li>Hire and train team members to improve your infrastructure</li>
            <li>Balance budget, quality, and deployment success</li>
            <li>Navigate political intrigue and unforeseen events</li>
            <li>Maximize user satisfaction and revenue</li>
          </ul>
        </div>

        <div className="start-form">
          <input
            type="text"
            placeholder="Your name, Praefectus..."
            value={playerName}
            onChange={e => setPlayerName(e.target.value)}
          />
          <button
            className="btn btn-primary btn-large"
            onClick={onStartGame}
            disabled={playerName.trim() === ''}
          >
            Begin Your Rule
          </button>
        </div>

        <div className="start-footer">
          <p>Version 1.0 — React Frontend + ASP.NET Backend</p>
        </div>
      </div>
    </div>
  );
};
