import React from 'react';
import '../styles/GameDashboard.css';

interface GameDashboardProps {
  month: number;
  year: number;
  budget: number;
  monthlyRevenue: number;
  onAdvanceMonth: () => void;
}

export const GameDashboard: React.FC<GameDashboardProps> = ({
  month,
  year,
  budget,
  monthlyRevenue,
  onAdvanceMonth
}) => {
  return (
    <div className="game-dashboard">
      <div className="dashboard-header">
        <h2>Praefectus Nubium Dashboard</h2>
        <div className="time-info">
          <span className="date">Month {month}, Year {year}</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Budget</h3>
          <div className="stat-value">${budget.toLocaleString()}</div>
        </div>

        <div className="stat-card">
          <h3>Monthly Revenue</h3>
          <div className="stat-value">${monthlyRevenue.toLocaleString()}</div>
        </div>

        <div className="stat-card">
          <h3>Fiscal Status</h3>
          <div className={`stat-value ${budget >= 0 ? 'positive' : 'negative'}`}>
            {budget >= 0 ? 'Solvent' : 'Bankrupt'}
          </div>
        </div>
      </div>

      <button className="btn btn-primary" onClick={onAdvanceMonth}>
        Advance to Next Month
      </button>
    </div>
  );
};
