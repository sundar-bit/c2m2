import React from 'react';
import type { Domain, Answer, MaturityLevel } from '../types/c2m2';
import { maturityLevelInfo } from '../data/c2m2Data';
import { DonutChart } from './DonutChart';
import { DomainMILMatrix } from './DomainMILMatrix';

interface ResultsProps {
  domains: Domain[];
  answers: Record<string, Answer>;
  onRestart: () => void;
  showRestartButton?: boolean;
}

export const Results: React.FC<ResultsProps> = ({
  domains,
  answers,
  onRestart,
  showRestartButton = false
}) => {
  const calculateDomainAverage = (domain: Domain): number => {
    const domainAnswers = domain.practices
      .map(p => answers[p.id])
      .filter(a => a !== undefined);

    if (domainAnswers.length === 0) return 0;

    const milToNumber: Record<MaturityLevel, number> = {
      MIL0: 0,
      MIL1: 1,
      MIL2: 2,
      MIL3: 3
    };

    const sum = domainAnswers.reduce(
      (acc, answer) => acc + milToNumber[answer.maturityLevel],
      0
    );

    return sum / domainAnswers.length;
  };

  const calculateOverallAverage = (): number => {
    const allAnswers = Object.values(answers);
    if (allAnswers.length === 0) return 0;

    const milToNumber: Record<MaturityLevel, number> = {
      MIL0: 0,
      MIL1: 1,
      MIL2: 2,
      MIL3: 3
    };

    const sum = allAnswers.reduce(
      (acc, answer) => acc + milToNumber[answer.maturityLevel],
      0
    );

    return sum / allAnswers.length;
  };

  const getMaturityColor = (level: number): string => {
    if (level === 0) return '#ef4444';
    if (level < 1.5) return '#f59e0b';
    if (level < 2.5) return '#eab308';
    return '#22c55e';
  };

  const overallAverage = calculateOverallAverage();

  return (
    <div className="results-container">
      <h1>C2M2 Assessment Results</h1>

      <div className="overall-score">
        <div className="overall-score-content">
          <DonutChart score={overallAverage} maxScore={3} size={220} strokeWidth={35} />
          <div className="overall-score-text">
            <h2>Overall Maturity Level</h2>
            <p>Your organization has achieved an average maturity level across all domains.</p>
            <div className="maturity-legend">
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: '#ef4444' }}></span>
                <span>0.0-1.0: Initial</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: '#f59e0b' }}></span>
                <span>1.0-1.5: Developing</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: '#eab308' }}></span>
                <span>1.5-2.5: Managed</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: '#22c55e' }}></span>
                <span>2.5-3.0: Optimized</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DomainMILMatrix domains={domains} answers={answers} />

      <div className="results-summary">
        <h2>Domain Maturity Overview</h2>
        {domains.map(domain => {
          const average = calculateDomainAverage(domain);
          return (
            <div key={domain.id} className="domain-result">
              <div className="domain-result-header">
                <h3>{domain.name}</h3>
                <span className="domain-score" style={{ color: getMaturityColor(average) }}>
                  {average.toFixed(2)} / 3.00
                </span>
              </div>

              <div className="maturity-bar">
                <div
                  className="maturity-fill"
                  style={{
                    width: `${(average / 3) * 100}%`,
                    backgroundColor: getMaturityColor(average)
                  }}
                />
              </div>

              <div className="practice-results">
                {domain.practices.map(practice => {
                  const answer = answers[practice.id];
                  return answer ? (
                    <div key={practice.id} className="practice-result">
                      <span className="practice-name">{practice.name}</span>
                      <span className={`practice-level ${answer.maturityLevel.toLowerCase()}`}>
                        {maturityLevelInfo[answer.maturityLevel].label} - {maturityLevelInfo[answer.maturityLevel].name}
                      </span>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          );
        })}
      </div>

      {showRestartButton && (
        <div className="results-actions">
          <button onClick={onRestart} className="restart-button">
            Start New Assessment
          </button>
        </div>
      )}
    </div>
  );
};
