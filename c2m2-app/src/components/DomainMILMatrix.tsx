import React from 'react';
import type { Domain, Answer, MaturityLevel } from '../types/c2m2';

interface DomainMILMatrixProps {
  domains: Domain[];
  answers: Record<string, Answer>;
}

interface MILStats {
  fi: number;  // Fully Implemented
  li: number;  // Largely Implemented
  pi: number;  // Partially Implemented
  ni: number;  // Not Implemented
  total: number;
}

export const DomainMILMatrix: React.FC<DomainMILMatrixProps> = ({ domains, answers }) => {
  const getMILStats = (domain: Domain, mil: 1 | 2 | 3): MILStats => {
    const milPractices = domain.practices.filter(p => {
      const practiceId = p.id;
      const milNumber = parseInt(practiceId.split('-')[1]?.charAt(0) || '0');

      if (mil === 1) return milNumber === 1;
      if (mil === 2) return milNumber >= 1 && milNumber <= 2;
      if (mil === 3) return milNumber >= 1 && milNumber <= 3;
      return false;
    });

    const stats: MILStats = { fi: 0, li: 0, pi: 0, ni: 0, total: milPractices.length };

    milPractices.forEach(practice => {
      const answer = answers[practice.id];
      if (!answer) return;

      const level = answer.maturityLevel;
      if (level === 'MIL3') stats.fi++;
      else if (level === 'MIL2') stats.li++;
      else if (level === 'MIL1') stats.pi++;
      else stats.ni++;
    });

    return stats;
  };

  const renderMiniDonut = (stats: MILStats, domainId: string, mil: number) => {
    const total = stats.fi + stats.li + stats.pi + stats.ni;
    if (total === 0) return null;

    const fiPercent = (stats.fi / total) * 100;
    const liPercent = (stats.li / total) * 100;
    const piPercent = (stats.pi / total) * 100;
    const niPercent = (stats.ni / total) * 100;

    const size = 80;
    const strokeWidth = 20;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    let currentAngle = -90;

    const createArc = (percent: number, color: string) => {
      if (percent === 0) return null;

      const angle = (percent / 100) * 360;
      const startAngle = currentAngle;
      const endAngle = currentAngle + angle;
      currentAngle = endAngle;

      const startRad = (startAngle * Math.PI) / 180;
      const endRad = (endAngle * Math.PI) / 180;

      const x1 = size / 2 + radius * Math.cos(startRad);
      const y1 = size / 2 + radius * Math.sin(startRad);
      const x2 = size / 2 + radius * Math.cos(endRad);
      const y2 = size / 2 + radius * Math.sin(endRad);

      const largeArc = angle > 180 ? 1 : 0;

      return `M ${size / 2} ${size / 2} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    };

    return (
      <div className="mini-donut" key={`${domainId}-${mil}`}>
        <svg width={size} height={size} style={{ display: 'block' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth={strokeWidth}
          />
          {fiPercent > 0 && (
            <path d={createArc(fiPercent, '#1e40af')} fill="#1e40af" />
          )}
          {liPercent > 0 && (
            <path d={createArc(liPercent, '#60a5fa')} fill="#60a5fa" />
          )}
          {piPercent > 0 && (
            <path d={createArc(piPercent, '#fde047')} fill="#fde047" />
          )}
          {niPercent > 0 && (
            <path d={createArc(niPercent, '#facc15')} fill="#facc15" />
          )}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius - strokeWidth / 2}
            fill="white"
          />
          <text
            x={size / 2}
            y={size / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontSize: '20px', fontWeight: 'bold', fill: '#1f2937' }}
          >
            {stats.total}
          </text>
        </svg>
        <div className="mini-donut-labels">
          <span style={{ fontSize: '9px', color: '#6b7280' }}>
            {stats.fi > 0 && `${stats.fi}`}
            {stats.li > 0 && ` ${stats.li}`}
            {stats.pi > 0 && ` ${stats.pi}`}
            {stats.ni > 0 && ` ${stats.ni}`}
          </span>
        </div>
      </div>
    );
  };

  const getDomainAbbreviation = (domainId: string): string => {
    return domainId;
  };

  const getMILAchievement = (domain: Domain): number => {
    const mil1Stats = getMILStats(domain, 1);
    const mil2Stats = getMILStats(domain, 2);
    const mil3Stats = getMILStats(domain, 3);

    if (mil3Stats.pi > 0 || mil3Stats.ni > 0) {
      if (mil2Stats.pi > 0 || mil2Stats.ni > 0) {
        if (mil1Stats.pi > 0 || mil1Stats.ni > 0) {
          return 0;
        }
        return 1;
      }
      return 2;
    }
    return 3;
  };

  return (
    <div className="domain-mil-matrix">
      <h2>Summary of Responses by MIL and Domain</h2>

      <div className="matrix-legend">
        <div className="legend-row">
          <span className="legend-box" style={{ backgroundColor: '#1e40af' }}></span>
          <span>Fully Implemented (FI)</span>
          <span className="legend-box" style={{ backgroundColor: '#fde047' }}></span>
          <span>Partially Implemented (PI)</span>
        </div>
        <div className="legend-row">
          <span className="legend-box" style={{ backgroundColor: '#60a5fa' }}></span>
          <span>Largely Implemented (LI)</span>
          <span className="legend-box" style={{ backgroundColor: '#facc15' }}></span>
          <span>Not Implemented (NI)</span>
        </div>
      </div>

      <div className="matrix-grid">
        <div className="matrix-header">
          <div className="mil-column-label"></div>
          {domains.map(domain => (
            <div key={domain.id} className="domain-column-label">
              {getDomainAbbreviation(domain.id)}
            </div>
          ))}
        </div>

        {[3, 2, 1].map(mil => (
          <div key={mil} className="matrix-row">
            <div className="mil-label">MIL{mil}</div>
            {domains.map(domain => {
              const stats = getMILStats(domain, mil as 1 | 2 | 3);
              return (
                <div key={`${domain.id}-${mil}`} className="matrix-cell">
                  {renderMiniDonut(stats, domain.id, mil)}
                </div>
              );
            })}
          </div>
        ))}

        <div className="matrix-footer">
          <div className="mil-label">MIL Achieved</div>
          {domains.map(domain => {
            const achieved = getMILAchievement(domain);
            return (
              <div key={domain.id} className="mil-achieved">
                {achieved}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
