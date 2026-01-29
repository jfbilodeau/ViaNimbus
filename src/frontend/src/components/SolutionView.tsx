import React from 'react';
import { Solution } from '../types/game';
import '../styles/SolutionView.css';

interface SolutionViewProps {
  solution: Solution;
}

export const SolutionView: React.FC<SolutionViewProps> = ({ solution }) => {
  return (
    <div className="solution-view">
      <h2>{solution.name}</h2>
      <p className="description">{solution.description}</p>

      <div className="solution-grid">
        <div className="solution-section">
          <h3>Key Metrics</h3>
          <div className="metric-list">
            <div className="metric">
              <span className="label">Monthly Demand:</span>
              <span className="value">{solution.monthlyDemand.toLocaleString()} users</span>
            </div>
            <div className="metric">
              <span className="label">Satisfaction:</span>
              <span className={`value satisfaction-${Math.round(solution.satisfaction / 10)}`}>
                {solution.satisfaction.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        <div className="solution-section">
          <h3>Codebase Health</h3>
          <div className="health-chart">
            <div className="health-item">
              <label>Maturity</label>
              <div className="progress-bar">
                <div className="progress" style={{ width: `${solution.codebase.maturity}%` }}></div>
              </div>
              <span>{solution.codebase.maturity}%</span>
            </div>
            <div className="health-item">
              <label>Environment (IaC)</label>
              <div className="progress-bar">
                <div className="progress" style={{ width: `${solution.codebase.environment}%` }}></div>
              </div>
              <span>{solution.codebase.environment}%</span>
            </div>
            <div className="health-item">
              <label>Automation (CI/CD)</label>
              <div className="progress-bar">
                <div className="progress" style={{ width: `${solution.codebase.automation}%` }}></div>
              </div>
              <span>{solution.codebase.automation}%</span>
            </div>
            <div className="health-item">
              <label>Testing Coverage</label>
              <div className="progress-bar">
                <div className="progress" style={{ width: `${solution.codebase.testing}%` }}></div>
              </div>
              <span>{solution.codebase.testing}%</span>
            </div>
            <div className="health-item">
              <label>Data Integrity</label>
              <div className="progress-bar">
                <div className="progress" style={{ width: `${solution.codebase.dataIntegrity}%` }}></div>
              </div>
              <span>{solution.codebase.dataIntegrity}%</span>
            </div>
          </div>
        </div>

        <div className="solution-section">
          <h3>Issues</h3>
          <div className="issue-list">
            <div className="issue">
              <span className="label">Bugs:</span>
              <span className="value">{solution.codebase.bugs}</span>
            </div>
            <div className="issue">
              <span className="label">Technical Debt:</span>
              <span className="value">{solution.codebase.technicalDebt} points</span>
            </div>
          </div>
        </div>

        <div className="solution-section">
          <h3>Architecture</h3>
          <div className="arch-info">
            <div className="arch-item">
              <span className="label">Region:</span>
              <span className="value">{solution.architecture.region}</span>
            </div>
            <div className="arch-item">
              <span className="label">Scale:</span>
              <span className="value">{solution.architecture.scale.toLocaleString()} users</span>
            </div>
            <div className="arch-item">
              <span className="label">Redundancy:</span>
              <span className="value">{solution.architecture.redundancy}/10</span>
            </div>
            <div className="arch-item">
              <span className="label">Monitoring:</span>
              <span className="value">{solution.architecture.monitoring}/10</span>
            </div>
            <div className="arch-item">
              <span className="label">Failover:</span>
              <span className="value">{solution.architecture.failover}/10</span>
            </div>
          </div>
        </div>

        <div className="solution-section">
          <h3>Active Requirements</h3>
          {solution.requirements.length === 0 ? (
            <p className="empty-state">No active requirements</p>
          ) : (
            <div className="requirements-list">
              {solution.requirements.map(req => (
                <div key={req.id} className="requirement-item">
                  <p className="req-desc">{req.description}</p>
                  <div className="req-details">
                    <span>Dev: {req.complexity.dev}</span>
                    <span>Ops: {req.complexity.ops}</span>
                    <span>Automation: {req.complexity.automation}</span>
                    <span>Due: {new Date(req.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="solution-section">
          <h3>End Users</h3>
          <div className="users-list">
            {solution.endUsers.map((group, idx) => (
              <div key={idx} className="user-group">
                <span className="region">{group.region}</span>
                <span className="count">{group.userCount.toLocaleString()} users</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
