import React, { useState } from 'react';
import { Solution, TeamMember } from '../types/game';
import '../styles/SolutionTeamMode.css';

interface SolutionTeamModeProps {
  solution: Solution;
  teamMembers: TeamMember[];
  onAssignTeamMember: (memberId: string, activity: string) => void;
  onTrain: (memberId: string) => void;
  onFire: (memberId: string) => void;
}

type ActivityType = 'Development' | 'Operations' | 'DevOps' | 'Test' | 'Data';

const ACTIVITIES: ActivityType[] = ['Development', 'Operations', 'DevOps', 'Test', 'Data'];

export const SolutionTeamMode: React.FC<SolutionTeamModeProps> = ({
  solution,
  teamMembers,
  onAssignTeamMember,
  onTrain,
  onFire
}) => {
  const [draggedMember, setDraggedMember] = useState<TeamMember | null>(null);
  const [assignedMembers, setAssignedMembers] = useState<{ [key in ActivityType]: TeamMember[] }>({
    Development: [],
    Operations: [],
    DevOps: [],
    Test: [],
    Data: []
  });

  const handleDragStart = (member: TeamMember) => {
    setDraggedMember(member);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropOnActivity = (activity: ActivityType) => {
    if (!draggedMember) return;

    // Check if member is already assigned to this activity
    if (assignedMembers[activity].find(m => m.id === draggedMember.id)) {
      setDraggedMember(null);
      return;
    }

    // Determine the appropriate skill for the activity
    let requiredSkill: keyof typeof draggedMember.skills = 'dev';
    switch (activity) {
      case 'Development':
        requiredSkill = 'dev';
        break;
      case 'Operations':
      case 'DevOps':
        requiredSkill = 'ops';
        break;
      case 'Test':
        requiredSkill = 'testing';
        break;
      case 'Data':
        requiredSkill = 'dba';
        break;
    }

    // Prevent assignment if member has no skill in this area
    if (draggedMember.skills[requiredSkill] === 0) {
      alert(`${draggedMember.name} has no ${requiredSkill} skill and cannot be assigned to ${activity}.`);
      setDraggedMember(null);
      return;
    }

    // Add member to the activity
    setAssignedMembers(prev => ({
      ...prev,
      [activity]: [...prev[activity], draggedMember]
    }));

    onAssignTeamMember(draggedMember.id, activity);
    setDraggedMember(null);
  };

  const handleRemoveFromActivity = (activity: ActivityType, memberId: string) => {
    setAssignedMembers(prev => ({
      ...prev,
      [activity]: prev[activity].filter(m => m.id !== memberId)
    }));
  };

  const getAvailableMembers = () => {
    const assignedIds = new Set(
      Object.values(assignedMembers).flatMap(members => members.map(m => m.id))
    );
    return teamMembers.filter(m => !assignedIds.has(m.id));
  };

  return (
    <div className="solution-team-mode">
      <div className="solution-header">
        <h2>{solution.name}</h2>
        <p className="description">{solution.description}</p>
      </div>

      <div className="solution-metrics">
        <div className="metric-card">
          <h4>Satisfaction</h4>
          <div className={`metric-value satisfaction-${Math.round(solution.satisfaction / 10)}`}>
            {solution.satisfaction.toFixed(1)}%
          </div>
        </div>
        <div className="metric-card">
          <h4>Monthly Demand</h4>
          <div className="metric-value">{solution.monthlyDemand.toLocaleString()} users</div>
        </div>
      </div>

      <div className="team-assignment-section">
        <div className="available-team">
          <h3>Available Team Members ({getAvailableMembers().length})</h3>
          <div className="available-members-list">
            {getAvailableMembers().length === 0 ? (
              <p className="empty-state">All team members are assigned</p>
            ) : (
              getAvailableMembers().map(member => (
                <div
                  key={member.id}
                  className="team-member-drag"
                  draggable
                  onDragStart={() => handleDragStart(member)}
                >
                  <img
                    src={`/images/team/face${member.face}.png`}
                    alt={member.name}
                    className="member-face-small"
                  />
                  <div className="member-info-drag">
                    <h5>{member.name}</h5>
                    <div className="member-skills-small">
                      {member.skills.dev > 0 && <span className="skill-badge dev">Dev: {member.skills.dev}</span>}
                      {member.skills.ops > 0 && <span className="skill-badge ops">Ops: {member.skills.ops}</span>}
                      {member.skills.dba > 0 && <span className="skill-badge dba">DBA: {member.skills.dba}</span>}
                      {member.skills.testing > 0 && <span className="skill-badge test">Test: {member.skills.testing}</span>}
                    </div>
                  </div>
                  <div className="member-actions-drag">
                    <button
                      className="btn btn-small"
                      onClick={() => onTrain(member.id)}
                      title="Train"
                    >
                      📚
                    </button>
                    <button
                      className="btn btn-danger btn-small"
                      onClick={() => {
                        if (window.confirm(`Fire ${member.name}?`)) {
                          onFire(member.id);
                        }
                      }}
                      title="Fire"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="activities-grid">
          {ACTIVITIES.map(activity => (
            <div
              key={activity}
              className="activity-drop-zone"
              onDragOver={handleDragOver}
              onDrop={() => handleDropOnActivity(activity)}
            >
              <h3>{activity}</h3>
              <div className="assigned-members">
                {assignedMembers[activity].length === 0 ? (
                  <p className="drop-hint">Drag team members here</p>
                ) : (
                  assignedMembers[activity].map(member => (
                    <div key={member.id} className="assigned-member">
                      <img
                        src={`/images/team/face${member.face}.png`}
                        alt={member.name}
                        className="member-face-small"
                      />
                      <div className="assigned-member-info">
                        <p>{member.name}</p>
                      </div>
                      <button
                        className="remove-btn"
                        onClick={() => handleRemoveFromActivity(activity, member.id)}
                        title="Remove from activity"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="codebase-health">
        <h3>Codebase Health</h3>
        <div className="health-grid">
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

      <div className="issues-section">
        <h3>Issues</h3>
        <div className="issues-grid">
          <div className="issue-item">
            <span className="label">Bugs:</span>
            <span className="value">{solution.codebase.bugs}</span>
          </div>
          <div className="issue-item">
            <span className="label">Technical Debt:</span>
            <span className="value">{solution.codebase.technicalDebt} points</span>
          </div>
        </div>
      </div>
    </div>
  );
};
