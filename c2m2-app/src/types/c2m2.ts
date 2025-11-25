export type MaturityLevel = 'MIL0' | 'MIL1' | 'MIL2' | 'MIL3';

export interface ResponseOption {
  value: MaturityLevel;
  label: string;
  description: string;
}

export interface Practice {
  id: string;
  name: string;
  description: string;
  objective: string;
  maturityLevels: {
    [key in MaturityLevel]?: string;
  };
}

export interface Domain {
  id: string;
  name: string;
  description: string;
  practices: Practice[];
}

export interface Answer {
  practiceId: string;
  maturityLevel: MaturityLevel;
  notes?: string;
}

export interface Assessment {
  answers: Record<string, Answer>;
  currentDomainIndex: number;
  currentPracticeIndex: number;
  completedAt?: Date;
}

export interface DomainResult {
  domainId: string;
  domainName: string;
  averageMaturity: number;
  practiceResults: {
    practiceId: string;
    practiceName: string;
    maturityLevel: MaturityLevel;
  }[];
}
