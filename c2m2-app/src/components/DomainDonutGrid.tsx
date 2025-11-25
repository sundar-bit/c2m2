import React from 'react';
import type { Domain, Answer, MaturityLevel } from '../types/c2m2';
import { DonutChart } from './DonutChart';

interface DomainDonutGridProps {
  domains: Domain[];
  answers: Record<string, Answer>;
}

export const DomainDonutGrid: React.FC<DomainDonutGridProps> = ({ domains, answers }) => {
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

  const getAnsweredCount = (domain: Domain): number => {
    return domain.practices.filter(p => answers[p.id] !== undefined).length;
  };

  return (
    <div className="domain-donut-grid-container">
      <h1 className="grid-title">C2M2 Assessment Dashboard</h1>
      <p className="grid-subtitle">Real-time Maturity Level Assessment by Domain</p>

      <div className="domain-donut-grid">
        {domains.map(domain => {
          const average = calculateDomainAverage(domain);
          const answered = getAnsweredCount(domain);
          const total = domain.practices.length;
          const completion = total > 0 ? (answered / total) * 100 : 0;

          return (
            <div key={domain.id} className="domain-donut-card">
              <div className="domain-donut-header">
                <h3 className="domain-id">{domain.id}</h3>
                <p className="domain-name">{domain.name}</p>
              </div>

              <div className="domain-donut-chart-wrapper">
                <DonutChart
                  score={average}
                  maxScore={3}
                  size={160}
                  strokeWidth={24}
                />
              </div>

              <div className="domain-donut-footer">
                <div className="completion-badge">
                  {answered} / {total} practices
                </div>
                <div className="completion-bar">
                  <div
                    className="completion-fill"
                    style={{ width: `${completion}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
