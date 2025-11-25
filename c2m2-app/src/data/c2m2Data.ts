import type { Domain } from '../types/c2m2';

// Sample C2M2 v2.1 domains and practices
// This data should be replaced with actual data from the Excel file
export const c2m2Domains: Domain[] = [
  {
    id: 'ASSET',
    name: 'Asset, Change, and Configuration Management',
    description: 'Managing organizational assets and their configurations throughout their lifecycle.',
    practices: [
      {
        id: 'ASSET-1',
        name: 'Manage Asset Inventory',
        description: 'Maintain an inventory of organizational assets.',
        objective: 'Identify and document assets to support cybersecurity activities.',
        maturityLevels: {
          MIL0: 'No asset inventory exists.',
          MIL1: 'Asset inventory is created and maintained on an ad-hoc basis.',
          MIL2: 'Asset inventory is consistently managed with defined processes.',
          MIL3: 'Asset inventory management is continuously improved and optimized.'
        }
      },
      {
        id: 'ASSET-2',
        name: 'Manage Configuration',
        description: 'Manage the configuration of organizational assets.',
        objective: 'Maintain secure configurations throughout the asset lifecycle.',
        maturityLevels: {
          MIL0: 'No configuration management process exists.',
          MIL1: 'Configuration management is performed reactively.',
          MIL2: 'Configuration management follows documented procedures.',
          MIL3: 'Configuration management is continuously monitored and improved.'
        }
      },
      {
        id: 'ASSET-3',
        name: 'Manage Change',
        description: 'Manage changes to organizational assets and their configurations.',
        objective: 'Control changes to minimize cybersecurity risk.',
        maturityLevels: {
          MIL0: 'No change management process exists.',
          MIL1: 'Change management is informal and inconsistent.',
          MIL2: 'Change management follows a documented process.',
          MIL3: 'Change management is integrated with risk management and continuously improved.'
        }
      }
    ]
  },
  {
    id: 'THREAT',
    name: 'Threat and Vulnerability Management',
    description: 'Identifying, analyzing, and managing cybersecurity threats and vulnerabilities.',
    practices: [
      {
        id: 'THREAT-1',
        name: 'Identify Threats',
        description: 'Identify cybersecurity threats to organizational assets.',
        objective: 'Understand the threat landscape facing the organization.',
        maturityLevels: {
          MIL0: 'Threat identification is not performed.',
          MIL1: 'Threat identification is performed on an ad-hoc basis.',
          MIL2: 'Threat identification follows a documented process.',
          MIL3: 'Threat identification is continuously updated with threat intelligence.'
        }
      },
      {
        id: 'THREAT-2',
        name: 'Identify Vulnerabilities',
        description: 'Identify vulnerabilities in organizational assets.',
        objective: 'Discover weaknesses that could be exploited by threats.',
        maturityLevels: {
          MIL0: 'Vulnerability identification is not performed.',
          MIL1: 'Vulnerability identification is performed reactively.',
          MIL2: 'Regular vulnerability assessments are conducted.',
          MIL3: 'Continuous vulnerability monitoring and assessment is performed.'
        }
      },
      {
        id: 'THREAT-3',
        name: 'Manage Vulnerabilities',
        description: 'Manage identified vulnerabilities through remediation or mitigation.',
        objective: 'Reduce risk by addressing vulnerabilities in a timely manner.',
        maturityLevels: {
          MIL0: 'Vulnerability management is not performed.',
          MIL1: 'Vulnerabilities are addressed reactively without prioritization.',
          MIL2: 'Vulnerability remediation follows a documented, risk-based process.',
          MIL3: 'Vulnerability management is continuously improved with metrics and automation.'
        }
      }
    ]
  },
  {
    id: 'RISK',
    name: 'Risk Management',
    description: 'Managing cybersecurity risks to organizational assets and operations.',
    practices: [
      {
        id: 'RISK-1',
        name: 'Establish Risk Management Strategy',
        description: 'Establish and maintain an organizational cybersecurity risk management strategy.',
        objective: 'Define how cybersecurity risks will be identified, analyzed, and managed.',
        maturityLevels: {
          MIL0: 'No risk management strategy exists.',
          MIL1: 'Risk management is performed informally without a documented strategy.',
          MIL2: 'A documented risk management strategy is established and followed.',
          MIL3: 'Risk management strategy is regularly reviewed and improved based on lessons learned.'
        }
      },
      {
        id: 'RISK-2',
        name: 'Identify Risks',
        description: 'Identify cybersecurity risks to organizational assets and operations.',
        objective: 'Understand what risks the organization faces.',
        maturityLevels: {
          MIL0: 'Risk identification is not performed.',
          MIL1: 'Risks are identified on an ad-hoc basis when issues arise.',
          MIL2: 'Risks are systematically identified using a documented process.',
          MIL3: 'Risk identification is continuous and integrated with other processes.'
        }
      },
      {
        id: 'RISK-3',
        name: 'Analyze Risks',
        description: 'Analyze identified risks to determine their potential impact and likelihood.',
        objective: 'Prioritize risks based on their potential impact to the organization.',
        maturityLevels: {
          MIL0: 'Risk analysis is not performed.',
          MIL1: 'Risk analysis is informal and inconsistent.',
          MIL2: 'Risk analysis follows a documented methodology.',
          MIL3: 'Risk analysis uses quantitative methods and is continuously improved.'
        }
      },
      {
        id: 'RISK-4',
        name: 'Manage Risks',
        description: 'Manage identified risks through acceptance, mitigation, transfer, or avoidance.',
        objective: 'Reduce cybersecurity risk to acceptable levels.',
        maturityLevels: {
          MIL0: 'Risk management decisions are not made systematically.',
          MIL1: 'Risk management decisions are made reactively.',
          MIL2: 'Risk management follows a documented process with assigned accountability.',
          MIL3: 'Risk management is continuously monitored and improved with organizational learning.'
        }
      }
    ]
  },
  {
    id: 'IAM',
    name: 'Identity and Access Management',
    description: 'Managing user identities and controlling access to organizational assets.',
    practices: [
      {
        id: 'IAM-1',
        name: 'Manage Identities',
        description: 'Create, maintain, and remove user identities throughout their lifecycle.',
        objective: 'Ensure only authorized users have identities in organizational systems.',
        maturityLevels: {
          MIL0: 'Identity management is not performed.',
          MIL1: 'Identities are created and removed on an ad-hoc basis.',
          MIL2: 'Identity lifecycle management follows documented procedures.',
          MIL3: 'Identity management is automated and continuously improved.'
        }
      },
      {
        id: 'IAM-2',
        name: 'Control Access',
        description: 'Grant, modify, and revoke access based on approved authorizations.',
        objective: 'Ensure users have appropriate access to perform their duties.',
        maturityLevels: {
          MIL0: 'Access control is not systematically managed.',
          MIL1: 'Access is granted reactively without consistent authorization.',
          MIL2: 'Access control follows documented procedures with formal authorization.',
          MIL3: 'Access control is automated, monitored, and continuously improved.'
        }
      }
    ]
  },
  {
    id: 'SA',
    name: 'Situational Awareness',
    description: 'Monitoring and analyzing cybersecurity events to maintain awareness of the security posture.',
    practices: [
      {
        id: 'SA-1',
        name: 'Monitor Cybersecurity Events',
        description: 'Monitor organizational assets and networks for cybersecurity events.',
        objective: 'Detect potential cybersecurity incidents in a timely manner.',
        maturityLevels: {
          MIL0: 'Cybersecurity monitoring is not performed.',
          MIL1: 'Limited monitoring is performed reactively.',
          MIL2: 'Comprehensive monitoring follows documented procedures.',
          MIL3: 'Monitoring is automated, continuous, and integrated with threat intelligence.'
        }
      },
      {
        id: 'SA-2',
        name: 'Analyze Events',
        description: 'Analyze monitored events to identify potential incidents.',
        objective: 'Distinguish between normal activity and potential security incidents.',
        maturityLevels: {
          MIL0: 'Event analysis is not performed.',
          MIL1: 'Event analysis is performed reactively when issues are reported.',
          MIL2: 'Event analysis follows documented procedures with defined criteria.',
          MIL3: 'Advanced analytics and automation support continuous event analysis.'
        }
      }
    ]
  }
];

export const maturityLevelInfo = {
  MIL0: {
    label: 'MIL0',
    name: 'Not Performed',
    description: 'The practice is not performed or performed only partially.'
  },
  MIL1: {
    label: 'MIL1',
    name: 'Performed',
    description: 'The practice is performed but may be ad-hoc, informal, or reactive.'
  },
  MIL2: {
    label: 'MIL2',
    name: 'Managed',
    description: 'The practice follows documented procedures and is consistently performed.'
  },
  MIL3: {
    label: 'MIL3',
    name: 'Optimized',
    description: 'The practice is continuously monitored, measured, and improved.'
  }
};
