import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  domainName: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  total,
  domainName
}) => {
  const percentage = (current / total) * 100;

  return (
    <div className="progress-container">
      <div className="progress-info">
        <span className="progress-domain">{domainName}</span>
        <span className="progress-count">
          Question {current} of {total}
        </span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
