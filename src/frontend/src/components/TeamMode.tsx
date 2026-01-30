import React, { useState, useImperativeHandle, forwardRef } from 'react';
import { TeamMember, TeamMemberSkills } from '../types/game';
import '../styles/TeamMode.css';

interface TeamModeProps {
  teamMembers: TeamMember[];
  budget: number;
  onHire: (member: TeamMember) => void;
  onFire: (memberId: string) => void;
  onAssign: (memberId: string, task: string) => void;
  onTrain: (memberId: string) => void;
}

// Roman names for candidate generation
const MALE_FIRST_NAMES = [
  'Marcus', 'Gaius', 'Lucius', 'Publius', 'Quintus', 'Titus', 'Sextus',
  'Decimus', 'Gnaeus', 'Servius', 'Appius', 'Aulus', 'Spurius', 'Tiberius',
  'Caius', 'Numerius', 'Vibius', 'Kaeso', 'Manius', 'Postumus'
];

const FEMALE_FIRST_NAMES = [
  'Julia', 'Cornelia', 'Claudia', 'Livia', 'Octavia', 'Fulvia', 'Aurelia',
  'Aemilia', 'Valeria', 'Tullia', 'Pompeia', 'Junia', 'Terentia', 'Antonia',
  'Servilia', 'Lucilla', 'Fabia', 'Calpurnia', 'Marcia', 'Postumia'
];

const FAMILY_NAMES = [
  'Programmicus', 'Serverius', 'Databasus', 'Testicus', 'Cloudius',
  'Infrastructus', 'Deploytus', 'Scriptus', 'Algorithmus', 'Compilatus',
  'Debuggus', 'Codexius', 'Architectus', 'Repositus', 'Versionus',
  'Pipelineus', 'Automatus', 'Modularius', 'Refactorus', 'Optimizus'
];

interface Candidate {
  name: string;
  skills: TeamMemberSkills;
  salary: number;
  hiringCost: number;
  face: number;
}

// Helper functions for candidate generation
const randomInt = (min: number, max: number): number => 
  Math.floor(Math.random() * (max - min + 1)) + min;

const randomChoice = <T,>(array: T[]): T => 
  array[Math.floor(Math.random() * array.length)];

const applyVariance = (value: number, variance: number): number => 
  Math.round(value * (1 + (Math.random() * variance * 2 - variance)));

const generateRandomName = (): string => {
  const isMale = Math.random() > 0.5;
  const firstName = randomChoice(isMale ? MALE_FIRST_NAMES : FEMALE_FIRST_NAMES);
  const familyName = randomChoice(FAMILY_NAMES);
  return `${firstName} ${familyName}`;
};

const calculateCosts = (skills: TeamMemberSkills): { salary: number; hiringCost: number } => {
  const totalSkills = skills.dev + skills.ops + skills.dba + skills.testing;
  const baseHiringCost = totalSkills * totalSkills * 1000;
  const baseSalary = totalSkills * 100 + totalSkills * totalSkills * 10;
  
  return {
    hiringCost: applyVariance(baseHiringCost, 0.1),
    salary: applyVariance(baseSalary, 0.1)
  };
};

const generateCandidate = (primarySkill?: keyof TeamMemberSkills): Candidate => {
  const skills: TeamMemberSkills = { dev: 0, ops: 0, dba: 0, testing: 0 };
  const skillKeys = Object.keys(skills) as Array<keyof TeamMemberSkills>;
  
  // If no primary skill specified, pick one randomly
  const selectedPrimarySkill = primarySkill || randomChoice(skillKeys);
  
  // Set primary skill between 1-2
  skills[selectedPrimarySkill] = randomInt(1, 2);
  
  // 25% chance to have a point in another skill
  const otherSkills = skillKeys.filter(key => key !== selectedPrimarySkill);
  
  if (Math.random() < 0.25 && otherSkills.length > 0) {
    const randomSkill = randomChoice(otherSkills);
    // 75% chance for 1 point, 25% chance for 2 points
    skills[randomSkill] = Math.random() < 0.75 ? 1 : 2;
  }
  
  const { salary, hiringCost } = calculateCosts(skills);
  
  return {
    name: generateRandomName(),
    skills,
    salary,
    hiringCost,
    face: randomInt(1, 5)
  };
};

const generateCandidatePool = (): Candidate[] => {
  const candidates: Candidate[] = [];
  
  // Ensure at least 2 dev, 1 ops, 1 dba, 1 testing
  candidates.push(generateCandidate('dev'));
  candidates.push(generateCandidate('dev'));
  candidates.push(generateCandidate('ops'));
  candidates.push(generateCandidate('dba'));
  candidates.push(generateCandidate('testing'));
  
  // Generate 2 more random candidates
  candidates.push(generateCandidate());
  candidates.push(generateCandidate());
  
  return candidates;
};

const TASK_TYPES = [
  'Development',
  'Ops/IaC',
  'Automation',
  'DBA/Storage',
  'Bug Fixing',
  'Technical Debt Reduction',
  'Testing'
];

export const TeamMode = forwardRef<{ updateCandidates: () => void }, TeamModeProps>(({
  teamMembers,
  budget,
  onHire,
  onFire,
  onAssign,
  onTrain
}, ref) => {
  // Generate candidate pool once at component initialization
  const [candidatePool, setCandidatePool] = useState<Candidate[]>(() => generateCandidatePool());
  const updateCandidatePool = () => {
    setCandidatePool(prevPool => {
      let newPool = [...prevPool];
      
      // 50% chance to remove a random candidate (if pool > 3)
      if (Math.random() < 0.5 && newPool.length > 3) {
        const randomIdx = Math.floor(Math.random() * newPool.length);
        newPool.splice(randomIdx, 1);
      }
      
      // 50% chance to add a new candidate (if pool < 7)
      if (Math.random() < 0.5 && newPool.length < 7) {
        newPool.push(generateCandidate());
      }
      
      // Ensure pool stays between 3-7
      while (newPool.length < 3) {
        newPool.push(generateCandidate());
      }
      while (newPool.length > 7) {
        const randomIdx = Math.floor(Math.random() * newPool.length);
        newPool.splice(randomIdx, 1);
      }
      
      return newPool;
    });
  };

  // Expose updateCandidatePool to parent component
  useImperativeHandle(ref, () => ({
    updateCandidates: updateCandidatePool
  }), []);

  const handleHire = (candidate: Candidate) => {
    const newMember: TeamMember = {
      id: `member-${Date.now()}`,
      name: candidate.name,
      salary: candidate.salary,
      hiringCost: candidate.hiringCost,
      skills: candidate.skills,
      state: 'available',
      face: candidate.face
    };
    onHire(newMember);
    // Remove hired candidate from the pool
    setCandidatePool(prevPool => prevPool.filter(c => c !== candidate));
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
                <img
                  src={`/images/team/face${member.face}.png`}
                  alt={member.name}
                  className="member-face"
                />
                <div className="member-header">
                  <h4>{member.name}</h4>
                  <span className={`state-badge ${member.state}`}>{member.state}</span>
                </div>

                <div className="member-skills">
                  {member.skills.dev > 0 && <span>Dev: {member.skills.dev}</span>}
                  {member.skills.ops > 0 && <span>Ops: {member.skills.ops}</span>}
                  {member.skills.dba > 0 && <span>DBA: {member.skills.dba}</span>}
                  {member.skills.testing > 0 && <span>Testing: {member.skills.testing}</span>}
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
                  <button 
                    className="btn btn-danger btn-small" 
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to fire ${member.name}?`)) {
                        onFire(member.id);
                      }
                    }}
                  >
                    Fire
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="hiring-section">
        <div className="candidates-list">
          <h3>Available Candidates</h3>
          {candidatePool.map((candidate, idx) => (
              <div key={idx} className="candidate-card">
                <img
                  src={`/images/team/face${candidate.face}.png`}
                  alt={candidate.name}
                  className="candidate-face"
                />
                <div className="candidate-info">
                  <h4>{candidate.name}</h4>
                  <div className="candidate-skills">
                    {candidate.skills.dev > 0 && <span>Dev: {candidate.skills.dev}</span>}
                    {candidate.skills.ops > 0 && <span>Ops: {candidate.skills.ops}</span>}
                    {candidate.skills.dba > 0 && <span>DBA: {candidate.skills.dba}</span>}
                    {candidate.skills.testing > 0 && <span>Testing: {candidate.skills.testing}</span>}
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
      </div>
    </div>
  );
});

TeamMode.displayName = 'TeamMode';
