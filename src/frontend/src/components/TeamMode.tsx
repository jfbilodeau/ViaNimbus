import React, { useState } from 'react';
import { TeamMember } from '../types/game';
import '../styles/TeamMode.css';

interface TeamModeProps {
  teamMembers: TeamMember[];
  budget: number;
  onHire: (member: TeamMember) => void;
  onFire: (memberId: string) => void;
  onAssign: (memberId: string, task: string) => void;
  onTrain: (memberId: string) => void;
}

// Sample candidates for hiring
const CANDIDATE_POOL = [
  {
    name: 'Gaius Programmicus',
    skills: { dev: 3, ops: 1, dba: 1, testing: 1 },
    salary: 500,
    hiringCost: 1000
  },
  {
    name: 'Octavia Infrastructure',
    skills: { dev: 1, ops: 3, dba: 2, testing: 1 },
    salary: 600,
    hiringCost: 1200
  },
  {
    name: 'Marcus Database',
    skills: { dev: 1, ops: 2, dba: 4, testing: 1 },
    salary: 700,
    hiringCost: 1400
  },
  {
    name: 'Julia Tester',
    skills: { dev: 2, ops: 1, dba: 1, testing: 4 },
    salary: 550,
    hiringCost: 1100
  }
];

const TASK_TYPES = [
  'Development',
  'Ops/IaC',
  'Automation',
  'DBA/Storage',
  'Bug Fixing',
  'Technical Debt Reduction',
  'Testing'
];

export const TeamMode: React.FC<TeamModeProps> = ({
  teamMembers,
  budget,
  onHire,
  onFire,
  onAssign,
  onTrain
}) => {
  const [showCandidates, setShowCandidates] = useState(false);

  const handleHire = (candidate: typeof CANDIDATE_POOL[0]) => {
    const newMember: TeamMember = {
      id: `member-${Date.now()}`,
      name: candidate.name,
      salary: candidate.salary,
      hiringCost: candidate.hiringCost,
      skills: candidate.skills,
      state: 'available'
    };
    onHire(newMember);
    setShowCandidates(false);
  };

  return (
    <div className="team-mode">
      <h2>Team Mode</h2>

      <div className="team-section">
        <h3>Current Team ({teamMembers.length} members)</h3>
        {teamMembers.length === 0 ? (
          <p className="empty-state">No team members hired yet. Start building your team!</p>
        ) : (
          <div className="team-list">
            {teamMembers.map(member => (
              <div key={member.id} className="team-member-card">
                <div className="member-header">
                  <h4>{member.name}</h4>
                  <span className={`state-badge ${member.state}`}>{member.state}</span>
                </div>

                <div className="member-skills">
                  <span>Dev: {member.skills.dev}</span>
                  <span>Ops: {member.skills.ops}</span>
                  <span>DBA: {member.skills.dba}</span>
                  <span>Testing: {member.skills.testing}</span>
                </div>

                <div className="member-info">
                  <span>Salary: ${member.salary}/month</span>
                </div>

                <div className="member-actions">
                  <select
                    className="task-select"
                    onChange={e => onAssign(member.id, e.target.value)}
                    value={member.assignedTask || ''}
                  >
                    <option value="">Assign task...</option>
                    {TASK_TYPES.map(task => (
                      <option key={task} value={task}>
                        {task}
                      </option>
                    ))}
                  </select>
                  <button className="btn btn-small" onClick={() => onTrain(member.id)}>
                    Train (+1 skill)
                  </button>
                  <button className="btn btn-danger btn-small" onClick={() => onFire(member.id)}>
                    Fire
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="hiring-section">
        <button
          className="btn btn-primary"
          onClick={() => setShowCandidates(!showCandidates)}
          disabled={budget < 1000}
        >
          {showCandidates ? 'Hide Candidates' : 'Hire Team Member'}
        </button>

        {showCandidates && (
          <div className="candidates-list">
            <h3>Available Candidates</h3>
            {CANDIDATE_POOL.map((candidate, idx) => (
              <div key={idx} className="candidate-card">
                <div className="candidate-info">
                  <h4>{candidate.name}</h4>
                  <div className="candidate-skills">
                    <span>Dev: {candidate.skills.dev}</span>
                    <span>Ops: {candidate.skills.ops}</span>
                    <span>DBA: {candidate.skills.dba}</span>
                    <span>Testing: {candidate.skills.testing}</span>
                  </div>
                  <div className="candidate-cost">
                    <span>Salary: ${candidate.salary}/month</span>
                    <span>Hiring Cost: ${candidate.hiringCost}</span>
                  </div>
                </div>
                <button
                  className="btn btn-success"
                  onClick={() => handleHire(candidate)}
                  disabled={budget < candidate.hiringCost}
                >
                  {budget < candidate.hiringCost ? 'Not Enough Budget' : 'Hire'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
