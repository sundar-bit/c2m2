import React from 'react';
import type { Domain, Answer, MaturityLevel } from '../types/c2m2';
import { PracticeQuestion } from './PracticeQuestion';
import { ProgressBar } from './ProgressBar';

interface QuestionnaireProps {
  domains: Domain[];
  currentDomainIndex: number;
  answers: Record<string, Answer>;
  onLevelSelect: (practiceId: string, level: MaturityLevel) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({
  domains,
  currentDomainIndex,
  answers,
  onLevelSelect,
  onNext,
  onPrevious
}) => {
  const currentDomain = domains[currentDomainIndex];

  const totalPractices = domains.reduce((sum, domain) => sum + domain.practices.length, 0);
  const answeredPractices = Object.keys(answers).length;

  // Calculate domain completion
  const domainAnsweredCount = currentDomain.practices.filter(
    p => answers[p.id] !== undefined
  ).length;
  const domainTotalCount = currentDomain.practices.length;

  const canGoPrevious = currentDomainIndex > 0;
  const isLastDomain = currentDomainIndex === domains.length - 1;

  return (
    <div className="questionnaire">
      <div className="questionnaire-header">
        <h1>C2M2 Self-Assessment Tool</h1>
        <ProgressBar
          current={answeredPractices}
          total={totalPractices}
          domainName={currentDomain.name}
        />
        <div className="domain-progress-info">
          <span className="domain-progress-text">
            Domain {currentDomainIndex + 1} of {domains.length}: <strong>{currentDomain.id}</strong>
          </span>
          <span className="domain-completion">
            {domainAnsweredCount} / {domainTotalCount} practices answered
          </span>
        </div>
      </div>

      <div className="domain-description">
        <h2>{currentDomain.name}</h2>
        <p>{currentDomain.description}</p>
      </div>

      <div className="practices-list">
        {currentDomain.practices.map((practice) => (
          <PracticeQuestion
            key={practice.id}
            practice={practice}
            selectedLevel={answers[practice.id]?.maturityLevel || null}
            onLevelSelect={(level) => onLevelSelect(practice.id, level)}
          />
        ))}
      </div>

      <div className="questionnaire-navigation">
        <button
          onClick={onPrevious}
          disabled={!canGoPrevious}
          className="nav-button secondary"
        >
          Previous Domain
        </button>

        <button
          onClick={onNext}
          className="nav-button primary"
        >
          {isLastDomain ? 'Complete Assessment' : 'Next Domain'}
        </button>
      </div>
    </div>
  );
};
