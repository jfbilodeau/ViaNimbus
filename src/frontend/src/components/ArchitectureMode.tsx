import React, { useState } from 'react';
import { Solution } from '../types/game';
import { REGIONS, getRegionByName } from '../lib/gameEngine';
import '../styles/ArchitectureMode.css';

interface ArchitectureModeProps {
  solution: Solution;
  onUpdate: (solution: Solution) => void;
}

const SCALE_OPTIONS = [1000, 10000, 100000, 1000000];

export const ArchitectureMode: React.FC<ArchitectureModeProps> = ({
  solution,
  onUpdate
}) => {
  const [selectedRegion, setSelectedRegion] = useState(solution.architecture.region);
  const [selectedScale, setSelectedScale] = useState(solution.architecture.scale);
  const [redundancy, setRedundancy] = useState(solution.architecture.redundancy);
  const [monitoring, setMonitoring] = useState(solution.architecture.monitoring);
  const [failover, setFailover] = useState(solution.architecture.failover);

  const currentRegion = getRegionByName(selectedRegion);

  const handleApplyChanges = () => {
    const updatedSolution = {
      ...solution,
      architecture: {
        region: selectedRegion,
        scale: selectedScale,
        redundancy,
        monitoring,
        failover
      }
    };
    onUpdate(updatedSolution);
  };

  return (
    <div className="architecture-mode">
      <h2>Architecture Mode</h2>

      <div className="architecture-grid">
        <div className="architecture-section">
          <h3>Region Selection</h3>
          <div className="region-selector">
            {REGIONS.map(region => (
              <div key={region.name} className="region-option">
                <input
                  type="radio"
                  id={region.name}
                  name="region"
                  value={region.name}
                  checked={selectedRegion === region.name}
                  onChange={e => setSelectedRegion(e.target.value)}
                />
                <label htmlFor={region.name}>
                  <strong>{region.name}</strong>
                  <p>{region.description}</p>
                  <div className="region-stats">
                    <span>Latency: {region.latency}ms</span>
                    <span>Cost: {(region.costMultiplier * 100).toFixed(0)}%</span>
                    <span>Reliability: {(region.reliability * 100).toFixed(0)}%</span>
                    <span>Risk: {(region.risk * 100).toFixed(0)}%</span>
                  </div>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="architecture-section">
          <h3>Deployment Scale</h3>
          <div className="scale-selector">
            {SCALE_OPTIONS.map(scale => (
              <button
                key={scale}
                className={`scale-btn ${selectedScale === scale ? 'active' : ''}`}
                onClick={() => setSelectedScale(scale)}
              >
                {scale.toLocaleString()} users
              </button>
            ))}
          </div>
        </div>

        <div className="architecture-section">
          <h3>Infrastructure Features</h3>
          <div className="feature-controls">
            <div className="feature-control">
              <label>Redundancy (0-10)</label>
              <input
                type="range"
                min="0"
                max="10"
                value={redundancy}
                onChange={e => setRedundancy(Number(e.target.value))}
              />
              <span>{redundancy}</span>
            </div>

            <div className="feature-control">
              <label>Monitoring (0-10)</label>
              <input
                type="range"
                min="0"
                max="10"
                value={monitoring}
                onChange={e => setMonitoring(Number(e.target.value))}
              />
              <span>{monitoring}</span>
            </div>

            <div className="feature-control">
              <label>Failover (0-10)</label>
              <input
                type="range"
                min="0"
                max="10"
                value={failover}
                onChange={e => setFailover(Number(e.target.value))}
              />
              <span>{failover}</span>
            </div>
          </div>
        </div>

        {currentRegion && (
          <div className="architecture-section region-summary">
            <h3>Current Region Summary</h3>
            <div className="summary-content">
              <p><strong>{currentRegion.name}</strong></p>
              <p>{currentRegion.description}</p>
              <div className="summary-stats">
                <div className="stat">
                  <span className="label">Latency Impact:</span>
                  <span className="value">{currentRegion.latency}ms</span>
                </div>
                <div className="stat">
                  <span className="label">Cost Multiplier:</span>
                  <span className="value">{currentRegion.costMultiplier.toFixed(2)}x</span>
                </div>
                <div className="stat">
                  <span className="label">Reliability:</span>
                  <span className="value">{(currentRegion.reliability * 100).toFixed(1)}%</span>
                </div>
                <div className="stat">
                  <span className="label">Political Risk:</span>
                  <span className="value">{(currentRegion.risk * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <button className="btn btn-primary btn-large" onClick={handleApplyChanges}>
        Apply Architecture Changes
      </button>
    </div>
  );
};
