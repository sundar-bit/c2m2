import React from 'react';
import type { Practice, MaturityLevel } from '../types/c2m2';
import { maturityLevelInfo } from '../data/c2m2Data';

interface PracticeQuestionProps {
  practice: Practice;
  selectedLevel: MaturityLevel | null;
  onLevelSelect: (level: MaturityLevel) => void;
}

export const PracticeQuestion: React.FC<PracticeQuestionProps> = ({
  practice,
  selectedLevel,
  onLevelSelect
}) => {
  const levels: MaturityLevel[] = ['MIL0', 'MIL1', 'MIL2', 'MIL3'];

  return (
    <div className="practice-question">
      <div className="practice-header">
        <h2>{practice.name}</h2>
        <span className="practice-id">{practice.id}</span>
      </div>

      <div className="practice-description">
        <p><strong>Description:</strong> {practice.description}</p>
        <p><strong>Objective:</strong> {practice.objective}</p>
      </div>

      <div className="maturity-levels">
        <h3>Select Current Maturity Level:</h3>
        <div className="level-options">
          {levels.map((level) => (
            <button
              key={level}
              className={`level-option ${selectedLevel === level ? 'selected' : ''}`}
              onClick={() => onLevelSelect(level)}
            >
              <div className="level-header">
                <span className="level-label">{maturityLevelInfo[level].label}</span>
                <span className="level-name">{maturityLevelInfo[level].name}</span>
              </div>
              <p className="level-description">
                {practice.maturityLevels[level] || maturityLevelInfo[level].description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
