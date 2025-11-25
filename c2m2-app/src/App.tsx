import { useState } from 'react'
import type { Answer, MaturityLevel } from './types/c2m2'
import { Questionnaire } from './components/Questionnaire'
import { DomainDonutGrid } from './components/DomainDonutGrid'
import { c2m2Domains } from './data/c2m2DomainsComplete'
import './App.css'

function App() {
  const [currentDomainIndex, setCurrentDomainIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});

  const currentDomain = c2m2Domains[currentDomainIndex];

  const handleLevelSelect = (practiceId: string, level: MaturityLevel) => {
    setAnswers({
      ...answers,
      [practiceId]: {
        practiceId,
        maturityLevel: level
      }
    });
  };

  const handleNext = () => {
    // Check if all practices in current domain are answered
    const unansweredPractices = currentDomain.practices.filter(
      practice => !answers[practice.id]
    );

    if (unansweredPractices.length > 0) {
      alert(`Please answer all ${currentDomain.practices.length} practices before proceeding to the next domain.`);
      return;
    }

    // Move to next domain
    if (currentDomainIndex < c2m2Domains.length - 1) {
      setCurrentDomainIndex(currentDomainIndex + 1);
    }
  };

  const handlePrevious = () => {
    // Go back to previous domain
    if (currentDomainIndex > 0) {
      setCurrentDomainIndex(currentDomainIndex - 1);
    }
  };

  const handleRestart = () => {
    setCurrentDomainIndex(0);
    setAnswers({});
  };

  return (
    <div className="app">
      <div className="split-pane-container">
        <div className="left-pane">
          <Questionnaire
            domains={c2m2Domains}
            currentDomainIndex={currentDomainIndex}
            answers={answers}
            onLevelSelect={handleLevelSelect}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        </div>
        <div className="right-pane">
          <DomainDonutGrid
            domains={c2m2Domains}
            answers={answers}
          />
        </div>
      </div>
    </div>
  )
}

export default App
