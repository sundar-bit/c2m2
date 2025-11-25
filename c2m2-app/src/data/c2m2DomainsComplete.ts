import type { Domain } from '../types/c2m2';

// Complete C2M2 v2.1 domains and practices extracted from Excel
// C2M2 Version 2.1 - All 10 domains with comprehensive practice data
export const c2m2Domains: Domain[] = [
  {
    id: 'ASSET',
    name: 'Asset, Change, and Configuration Management',
    description: 'Managing organizational assets and their configurations throughout their lifecycle, including inventory management, configuration baselines, change management, data destruction, and organizational governance of these activities.',
    practices: [
      {
        id: 'ASSET-1a',
        name: 'Inventory IT and OT Assets',
        description: 'IT and OT assets that are important to the delivery of the function are inventoried, at least in an ad hoc manner',
        objective: 'Identify and document all critical assets to support cybersecurity activities.',
        maturityLevels: {
          MIL0: 'No asset inventory exists or assets are not identified.',
          MIL1: 'Asset inventory is created and maintained on an ad-hoc basis with limited formality.',
          MIL2: 'Asset inventory is consistently managed with defined processes and documented procedures.',
          MIL3: 'Asset inventory management is continuously improved with comprehensive attributes and automated tools.'
        }
      },
      {
        id: 'ASSET-1b',
        name: 'Include Threat-Relevant Assets',
        description: 'The IT and OT asset inventory includes assets within the function that may be leveraged to achieve a threat objective',
        objective: 'Ensure inventory covers assets of interest to threat actors.',
        maturityLevels: {
          MIL0: 'Threat-relevant assets are not identified.',
          MIL1: 'Some threat-relevant assets are identified but not systematically.',
          MIL2: 'Threat-relevant assets are identified and included in inventory systematically.',
          MIL3: 'Threat-relevant assets are continuously monitored and updated based on threat intelligence.'
        }
      },
      {
        id: 'ASSET-1c',
        name: 'Prioritize Assets',
        description: 'Inventoried IT and OT assets are prioritized based on defined criteria that include importance to the delivery of the function',
        objective: 'Establish asset priorities to focus cybersecurity efforts.',
        maturityLevels: {
          MIL0: 'Assets are not prioritized.',
          MIL1: 'Asset prioritization is performed reactively without consistent criteria.',
          MIL2: 'Assets are prioritized based on documented criteria.',
          MIL3: 'Asset prioritization is continuously reviewed and updated using quantitative methods.'
        }
      },
      {
        id: 'ASSET-1d',
        name: 'Include Threat Considerations in Prioritization',
        description: 'Prioritization criteria include consideration of the degree to which an asset within the function may be leveraged to achieve a threat objective',
        objective: 'Integrate threat analysis into asset prioritization.',
        maturityLevels: {
          MIL0: 'Threat considerations are not included in prioritization.',
          MIL1: 'Threat considerations are informally considered in some prioritizations.',
          MIL2: 'Threat considerations are systematically included in prioritization criteria.',
          MIL3: 'Threat considerations are continuously monitored and integrated with risk assessments.'
        }
      },
      {
        id: 'ASSET-1e',
        name: 'Include Supportive Attributes',
        description: 'The IT and OT inventory includes attributes that support cybersecurity activities (for example, location, asset priority, asset owner, operating system, and firmware versions)',
        objective: 'Maintain detailed asset attributes for effective cybersecurity management.',
        maturityLevels: {
          MIL0: 'No asset attributes are tracked.',
          MIL1: 'Minimal asset attributes are collected on an ad-hoc basis.',
          MIL2: 'Defined asset attributes are collected and maintained consistently.',
          MIL3: 'Comprehensive asset attributes are automated and continuously updated.'
        }
      },
      {
        id: 'ASSET-1f',
        name: 'Maintain Complete Asset Inventory',
        description: 'The IT and OT asset inventory is complete (the inventory includes all assets within the function)',
        objective: 'Ensure no critical assets are missing from inventory.',
        maturityLevels: {
          MIL0: 'Asset inventory is incomplete with many missing assets.',
          MIL1: 'Asset inventory is mostly incomplete but includes major assets.',
          MIL2: 'Asset inventory is substantially complete with documented processes for updates.',
          MIL3: 'Asset inventory is comprehensively complete with automated discovery and validation.'
        }
      },
      {
        id: 'ASSET-1g',
        name: 'Keep Inventory Current',
        description: 'The IT and OT asset inventory is current, that is, it is updated periodically and according to defined triggers, such as system changes',
        objective: 'Maintain accurate and up-to-date asset inventory.',
        maturityLevels: {
          MIL0: 'Asset inventory is not updated and becomes outdated quickly.',
          MIL1: 'Asset inventory is updated reactively when significant changes occur.',
          MIL2: 'Asset inventory is updated periodically and when defined triggers occur.',
          MIL3: 'Asset inventory is continuously updated with automated discovery and validation.'
        }
      },
      {
        id: 'ASSET-1h',
        name: 'Sanitize or Destroy Assets at End of Life',
        description: 'Data is destroyed or securely removed from IT and OT assets prior to redeployment and at end of life',
        objective: 'Prevent unauthorized access to data when assets are reused or disposed.',
        maturityLevels: {
          MIL0: 'Data destruction is not performed; data may remain on decommissioned assets.',
          MIL1: 'Data destruction is performed on an ad-hoc basis without consistent standards.',
          MIL2: 'Data destruction follows documented procedures and appropriate techniques.',
          MIL3: 'Data destruction is automated with verification and audit trails maintained.'
        }
      },
      {
        id: 'ASSET-2a',
        name: 'Inventory Information Assets',
        description: 'Information assets that are important to the delivery of the function (for example, SCADA set points and customer information) are inventoried, at least in an ad hoc manner',
        objective: 'Identify and document critical information assets.',
        maturityLevels: {
          MIL0: 'Information assets are not inventoried.',
          MIL1: 'Information assets are inventoried on an ad-hoc basis without systematic approach.',
          MIL2: 'Information assets are inventoried systematically with defined processes.',
          MIL3: 'Information assets are comprehensively inventoried with automated tools and continuous updates.'
        }
      },
      {
        id: 'ASSET-2b',
        name: 'Include Threat-Leverageable Information Assets',
        description: 'The information asset inventory includes information assets within the function that may be leveraged to achieve a threat objective',
        objective: 'Ensure information assets of interest to threat actors are identified.',
        maturityLevels: {
          MIL0: 'Threat-leverageable information assets are not identified.',
          MIL1: 'Some threat-leverageable assets are identified but not systematically.',
          MIL2: 'Threat-leverageable information assets are identified systematically.',
          MIL3: 'Threat-leverageable assets are continuously monitored based on threat analysis.'
        }
      },
      {
        id: 'ASSET-2c',
        name: 'Categorize Information Assets',
        description: 'Inventoried information assets are categorized based on defined criteria that includes importance to the delivery of the function',
        objective: 'Classify information assets for appropriate protection.',
        maturityLevels: {
          MIL0: 'Information assets are not categorized.',
          MIL1: 'Information assets are categorized informally and inconsistently.',
          MIL2: 'Information assets are categorized based on documented criteria.',
          MIL3: 'Information assets are continuously categorized with automated systems and refinement.'
        }
      },
      {
        id: 'ASSET-2d',
        name: 'Include Threat Considerations in Categorization',
        description: 'Categorization criteria include consideration of the degree to which an asset within the function may be leveraged to achieve a threat objective',
        objective: 'Integrate threat analysis into information asset categorization.',
        maturityLevels: {
          MIL0: 'Threat considerations are not included in categorization.',
          MIL1: 'Threat considerations are informally considered in some categorizations.',
          MIL2: 'Threat considerations are systematically included in categorization criteria.',
          MIL3: 'Threat considerations are continuously monitored and integrated into categorization.'
        }
      },
      {
        id: 'ASSET-2e',
        name: 'Include Information Asset Attributes',
        description: 'The information asset inventory includes attributes that support cybersecurity activities (for example, asset category, backup locations and frequencies, storage locations, asset owner, cybersecurity requirements)',
        objective: 'Maintain detailed information asset attributes for cybersecurity management.',
        maturityLevels: {
          MIL0: 'No information asset attributes are tracked.',
          MIL1: 'Minimal attributes are collected on an ad-hoc basis.',
          MIL2: 'Defined attributes are collected and maintained consistently.',
          MIL3: 'Comprehensive attributes are automated and continuously updated.'
        }
      },
      {
        id: 'ASSET-2f',
        name: 'Maintain Complete Information Asset Inventory',
        description: 'The information asset inventory is complete (the inventory includes all assets within the function)',
        objective: 'Ensure no critical information assets are missing from inventory.',
        maturityLevels: {
          MIL0: 'Information asset inventory is incomplete with many missing assets.',
          MIL1: 'Inventory is mostly incomplete but includes major information assets.',
          MIL2: 'Inventory is substantially complete with documented update processes.',
          MIL3: 'Inventory is comprehensively complete with automated validation.'
        }
      },
      {
        id: 'ASSET-2g',
        name: 'Keep Information Asset Inventory Current',
        description: 'The information asset inventory is current, that is, it is updated periodically and according to defined triggers, such as system changes',
        objective: 'Maintain accurate and up-to-date information asset inventory.',
        maturityLevels: {
          MIL0: 'Information asset inventory is not updated and becomes outdated quickly.',
          MIL1: 'Inventory is updated reactively when significant changes occur.',
          MIL2: 'Inventory is updated periodically and when defined triggers occur.',
          MIL3: 'Inventory is continuously updated with automated discovery tools.'
        }
      },
      {
        id: 'ASSET-2h',
        name: 'Sanitize or Destroy Information Assets',
        description: 'Information assets are sanitized or destroyed at end of life using techniques appropriate to their cybersecurity requirements',
        objective: 'Prevent unauthorized access to information when assets are retired.',
        maturityLevels: {
          MIL0: 'Information assets are not sanitized; data may remain after retirement.',
          MIL1: 'Information assets are sanitized on an ad-hoc basis without standards.',
          MIL2: 'Information asset sanitization follows documented procedures.',
          MIL3: 'Information asset sanitization is automated with verification and audit trails.'
        }
      },
      {
        id: 'ASSET-3a',
        name: 'Establish Configuration Baselines',
        description: 'Configuration baselines are established, at least in an ad hoc manner',
        objective: 'Define standard configurations for assets.',
        maturityLevels: {
          MIL0: 'No configuration baselines exist.',
          MIL1: 'Configuration baselines are established on an ad-hoc basis.',
          MIL2: 'Configuration baselines are documented and formally established.',
          MIL3: 'Configuration baselines are comprehensively documented and continuously refined.'
        }
      },
      {
        id: 'ASSET-3b',
        name: 'Use Configuration Baselines for Deployment',
        description: 'Configuration baselines are used to configure assets at deployment and restoration',
        objective: 'Apply consistent configurations across assets.',
        maturityLevels: {
          MIL0: 'Configuration baselines are not used for deployment.',
          MIL1: 'Configuration baselines are inconsistently applied to deployments.',
          MIL2: 'Configuration baselines are systematically used for deployment.',
          MIL3: 'Configuration baselines are automatically applied with verification.'
        }
      },
      {
        id: 'ASSET-3c',
        name: 'Align Baselines with Cybersecurity Architecture',
        description: 'Configuration baselines incorporate applicable requirements from the cybersecurity architecture (ARCHITECTURE-1f)',
        objective: 'Ensure configurations support cybersecurity requirements.',
        maturityLevels: {
          MIL0: 'Configuration baselines do not include cybersecurity requirements.',
          MIL1: 'Some cybersecurity requirements are informally included in baselines.',
          MIL2: 'Configuration baselines systematically incorporate cybersecurity requirements.',
          MIL3: 'Configuration baselines are continuously aligned with cybersecurity architecture.'
        }
      },
      {
        id: 'ASSET-3d',
        name: 'Review and Update Configuration Baselines',
        description: 'Configuration baselines are reviewed and updated periodically and according to defined triggers, such as system changes and changes to the cybersecurity architecture',
        objective: 'Keep configuration baselines current and relevant.',
        maturityLevels: {
          MIL0: 'Configuration baselines are never reviewed or updated.',
          MIL1: 'Configuration baselines are updated reactively when problems occur.',
          MIL2: 'Configuration baselines are reviewed periodically and when defined triggers occur.',
          MIL3: 'Configuration baselines are continuously reviewed and updated proactively.'
        }
      },
      {
        id: 'ASSET-3e',
        name: 'Monitor Configurations for Consistency',
        description: 'Asset configurations are monitored for consistency with baselines throughout the assets\' lifecycles',
        objective: 'Detect configuration deviations and maintain consistency.',
        maturityLevels: {
          MIL0: 'Asset configurations are not monitored for consistency.',
          MIL1: 'Configuration consistency is monitored reactively.',
          MIL2: 'Configuration consistency is monitored periodically.',
          MIL3: 'Configuration consistency is continuously monitored with automated tools.'
        }
      },
      {
        id: 'ASSET-4a',
        name: 'Evaluate and Approve Changes',
        description: 'Changes to assets are evaluated and approved before being implemented, at least in an ad hoc manner',
        objective: 'Control asset changes to minimize risk.',
        maturityLevels: {
          MIL0: 'Changes are not evaluated or approved.',
          MIL1: 'Changes are evaluated and approved on an ad-hoc basis.',
          MIL2: 'Changes follow a documented evaluation and approval process.',
          MIL3: 'Changes are continuously evaluated and approved with risk-based prioritization.'
        }
      },
      {
        id: 'ASSET-4b',
        name: 'Document Changes',
        description: 'Changes to assets are documented, at least in an ad hoc manner',
        objective: 'Maintain records of all asset changes.',
        maturityLevels: {
          MIL0: 'Changes are not documented.',
          MIL1: 'Changes are documented on an ad-hoc basis.',
          MIL2: 'Changes are documented systematically with defined procedures.',
          MIL3: 'Changes are automatically documented with full audit trails.'
        }
      },
      {
        id: 'ASSET-4c',
        name: 'Establish Documentation Requirements',
        description: 'Documentation requirements for asset changes are established and maintained',
        objective: 'Define standards for change documentation.',
        maturityLevels: {
          MIL0: 'No documentation requirements exist for changes.',
          MIL1: 'Documentation requirements are informal and inconsistent.',
          MIL2: 'Documentation requirements are formally established and documented.',
          MIL3: 'Documentation requirements are comprehensive and automatically enforced.'
        }
      },
      {
        id: 'ASSET-4d',
        name: 'Test Changes to Priority Assets',
        description: 'Changes to higher priority assets are tested prior to being deployed',
        objective: 'Verify changes will not disrupt critical assets.',
        maturityLevels: {
          MIL0: 'Changes are not tested before deployment.',
          MIL1: 'Changes are tested on an ad-hoc basis.',
          MIL2: 'Changes to priority assets are systematically tested before deployment.',
          MIL3: 'Changes are automatically tested in staging environments with regression analysis.'
        }
      },
      {
        id: 'ASSET-4e',
        name: 'Implement Changes Securely',
        description: 'Changes and updates are implemented in a secure manner',
        objective: 'Deploy changes without introducing security vulnerabilities.',
        maturityLevels: {
          MIL0: 'Changes are not implemented securely.',
          MIL1: 'Security considerations are informally considered in implementation.',
          MIL2: 'Changes are implemented following secure deployment procedures.',
          MIL3: 'Changes are automatically implemented with security controls and validation.'
        }
      },
      {
        id: 'ASSET-4f',
        name: 'Maintain Change Reversal Capability',
        description: 'The capability to reverse changes is established and maintained for assets that are important to the delivery of the function',
        objective: 'Enable rollback of problematic changes.',
        maturityLevels: {
          MIL0: 'No capability to reverse changes exists.',
          MIL1: 'Reversal capability exists but is informal and untested.',
          MIL2: 'Reversal capability is documented and tested periodically.',
          MIL3: 'Reversal capability is automated and continuously validated.'
        }
      },
      {
        id: 'ASSET-4g',
        name: 'Address Full Asset Lifecycle',
        description: 'Change management practices address the full lifecycle of assets (for example, acquisition, deployment, operation, retirement)',
        objective: 'Manage changes throughout asset lifecycle.',
        maturityLevels: {
          MIL0: 'Change management does not address lifecycle.',
          MIL1: 'Some lifecycle phases are addressed in change management.',
          MIL2: 'Change management systematically addresses full asset lifecycle.',
          MIL3: 'Change management is integrated across all lifecycle phases with continuous improvement.'
        }
      },
      {
        id: 'ASSET-4h',
        name: 'Test Cybersecurity Impact of Changes',
        description: 'Changes to higher priority assets are tested for cybersecurity impact prior to being deployed',
        objective: 'Verify changes do not introduce cybersecurity risks.',
        maturityLevels: {
          MIL0: 'Cybersecurity impact is not tested.',
          MIL1: 'Cybersecurity impact is informally evaluated.',
          MIL2: 'Cybersecurity impact is systematically tested before deployment.',
          MIL3: 'Cybersecurity impact is automatically tested with continuous monitoring.'
        }
      },
      {
        id: 'ASSET-4i',
        name: 'Include Cybersecurity Impact in Change Logs',
        description: 'Change logs include information about modifications that impact the cybersecurity requirements of assets',
        objective: 'Track cybersecurity-relevant changes.',
        maturityLevels: {
          MIL0: 'Change logs do not include cybersecurity information.',
          MIL1: 'Some cybersecurity information is informally recorded.',
          MIL2: 'Change logs systematically include cybersecurity impact information.',
          MIL3: 'Change logs automatically capture and analyze cybersecurity impacts.'
        }
      },
      {
        id: 'ASSET-5a',
        name: 'Document ASSET Domain Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the ASSET domain',
        objective: 'Formalize and communicate ASSET domain processes.',
        maturityLevels: {
          MIL0: 'No procedures are documented for ASSET activities.',
          MIL1: 'ASSET procedures are documented informally and inconsistently.',
          MIL2: 'ASSET procedures are formally documented and followed.',
          MIL3: 'ASSET procedures are comprehensively documented, regularly reviewed, and continuously improved.'
        }
      },
      {
        id: 'ASSET-5b',
        name: 'Provide Adequate Resources',
        description: 'Adequate resources (people, funding, and tools) are provided to support activities in the ASSET domain',
        objective: 'Ensure ASSET activities can be performed effectively.',
        maturityLevels: {
          MIL0: 'ASSET activities are under-resourced with minimal support.',
          MIL1: 'Limited resources are allocated to ASSET activities.',
          MIL2: 'Resources are adequately allocated to perform ASSET activities.',
          MIL3: 'Resources are comprehensively allocated with continuous evaluation and adjustment.'
        }
      },
      {
        id: 'ASSET-5c',
        name: 'Define Policy Requirements',
        description: 'Up-to-date policies or other organizational directives define requirements for activities in the ASSET domain',
        objective: 'Establish organizational expectations for ASSET activities.',
        maturityLevels: {
          MIL0: 'No policies define ASSET requirements.',
          MIL1: 'Policies informally define some ASSET requirements.',
          MIL2: 'Formal policies define ASSET requirements.',
          MIL3: 'Comprehensive policies define ASSET requirements and are regularly reviewed.'
        }
      },
      {
        id: 'ASSET-5d',
        name: 'Assign Responsibility and Authority',
        description: 'Responsibility, accountability, and authority for the performance of activities in the ASSET domain are assigned to personnel',
        objective: 'Clarify who is responsible for ASSET activities.',
        maturityLevels: {
          MIL0: 'Responsibility for ASSET activities is not assigned.',
          MIL1: 'Responsibility is informally assigned without clear authority.',
          MIL2: 'Responsibility is formally assigned with clear authority.',
          MIL3: 'Responsibility is clearly assigned with performance accountability and regular review.'
        }
      },
      {
        id: 'ASSET-5e',
        name: 'Ensure Personnel Have Required Skills',
        description: 'Personnel performing activities in the ASSET domain have the skills and knowledge needed to perform their assigned responsibilities',
        objective: 'Develop workforce competency in ASSET management.',
        maturityLevels: {
          MIL0: 'Personnel lack skills needed for ASSET activities.',
          MIL1: 'Some personnel have ASSET skills but gaps exist.',
          MIL2: 'Personnel have adequate skills for ASSET activities.',
          MIL3: 'Personnel have comprehensive skills with continuous training and development.'
        }
      },
      {
        id: 'ASSET-5f',
        name: 'Evaluate and Track Effectiveness',
        description: 'The effectiveness of activities in the ASSET domain is evaluated and tracked',
        objective: 'Measure and improve ASSET domain performance.',
        maturityLevels: {
          MIL0: 'Effectiveness is not evaluated.',
          MIL1: 'Effectiveness is informally evaluated on an ad-hoc basis.',
          MIL2: 'Effectiveness is systematically evaluated with defined metrics.',
          MIL3: 'Effectiveness is continuously evaluated with comprehensive metrics and continuous improvement.'
        }
      }
    ]
  },
  {
    id: 'THREAT',
    name: 'Threat and Vulnerability Management',
    description: 'Identifying, analyzing, and managing cybersecurity threats and vulnerabilities to organizational assets and functions.',
    practices: [
      {
        id: 'THREAT-1a',
        name: 'Identify Vulnerability Information Sources',
        description: 'Information sources to support cybersecurity vulnerability discovery are identified, at least in an ad hoc manner',
        objective: 'Identify where vulnerability information can be found.',
        maturityLevels: {
          MIL0: 'Vulnerability information sources are not identified.',
          MIL1: 'Some vulnerability sources are identified on an ad-hoc basis.',
          MIL2: 'Vulnerability sources are systematically identified and prioritized.',
          MIL3: 'Vulnerability sources are comprehensively identified with automated discovery.'
        }
      },
      {
        id: 'THREAT-1b',
        name: 'Gather and Interpret Vulnerability Information',
        description: 'Cybersecurity vulnerability information is gathered and interpreted for the function, at least in an ad hoc manner',
        objective: 'Collect and understand vulnerability information relevant to the organization.',
        maturityLevels: {
          MIL0: 'Vulnerability information is not gathered or interpreted.',
          MIL1: 'Vulnerability information is gathered on an ad-hoc basis.',
          MIL2: 'Vulnerability information is systematically gathered and interpreted.',
          MIL3: 'Vulnerability information is continuously gathered and analyzed with context.'
        }
      },
      {
        id: 'THREAT-1c',
        name: 'Perform Vulnerability Assessments',
        description: 'Cybersecurity vulnerability assessments are performed, at least in an ad hoc manner',
        objective: 'Discover vulnerabilities in organizational assets.',
        maturityLevels: {
          MIL0: 'Vulnerability assessments are not performed.',
          MIL1: 'Vulnerability assessments are performed on an ad-hoc basis.',
          MIL2: 'Vulnerability assessments are performed systematically.',
          MIL3: 'Vulnerability assessments are continuously performed with automated scanning.'
        }
      },
      {
        id: 'THREAT-1d',
        name: 'Mitigate Relevant Vulnerabilities',
        description: 'Cybersecurity vulnerabilities that are relevant to the delivery of the function are mitigated, at least in an ad hoc manner',
        objective: 'Address vulnerabilities that could impact operations.',
        maturityLevels: {
          MIL0: 'Vulnerabilities are not mitigated.',
          MIL1: 'Vulnerabilities are mitigated on an ad-hoc basis.',
          MIL2: 'Vulnerabilities are systematically mitigated.',
          MIL3: 'Vulnerabilities are continuously monitored and mitigated with automation.'
        }
      },
      {
        id: 'THREAT-1e',
        name: 'Monitor Priority Asset Vulnerability Sources',
        description: 'Cybersecurity vulnerability information sources that collectively address higher priority assets are monitored',
        objective: 'Monitor vulnerabilities in critical assets.',
        maturityLevels: {
          MIL0: 'Vulnerability sources for priority assets are not monitored.',
          MIL1: 'Vulnerability sources are monitored on an ad-hoc basis.',
          MIL2: 'Vulnerability sources are systematically monitored.',
          MIL3: 'Vulnerability sources are continuously monitored with real-time alerts.'
        }
      },
      {
        id: 'THREAT-1f',
        name: 'Perform Periodic Vulnerability Assessments',
        description: 'Cybersecurity vulnerability assessments are performed periodically and according to defined triggers, such as system changes and external events',
        objective: 'Conduct regular vulnerability assessment cycles.',
        maturityLevels: {
          MIL0: 'Periodic assessments are not performed.',
          MIL1: 'Assessments are performed infrequently and informally.',
          MIL2: 'Assessments are performed periodically on a defined schedule.',
          MIL3: 'Assessments are performed continuously with automated tools and triggered by events.'
        }
      },
      {
        id: 'THREAT-1g',
        name: 'Analyze and Prioritize Vulnerabilities',
        description: 'Identified cybersecurity vulnerabilities are analyzed and prioritized, and are addressed accordingly',
        objective: 'Focus on high-impact vulnerabilities.',
        maturityLevels: {
          MIL0: 'Vulnerabilities are not analyzed or prioritized.',
          MIL1: 'Vulnerabilities are informally analyzed and prioritized.',
          MIL2: 'Vulnerabilities are systematically analyzed and prioritized.',
          MIL3: 'Vulnerabilities are continuously analyzed with risk-based prioritization.'
        }
      },
      {
        id: 'THREAT-1h',
        name: 'Evaluate Operational Impact Before Patching',
        description: 'Operational impact to the function is evaluated prior to deploying patches or other mitigations',
        objective: 'Ensure patches do not disrupt operations.',
        maturityLevels: {
          MIL0: 'Operational impact is not evaluated before patching.',
          MIL1: 'Operational impact is informally evaluated for some patches.',
          MIL2: 'Operational impact is systematically evaluated before patching.',
          MIL3: 'Operational impact is automatically tested in staging environments.'
        }
      },
      {
        id: 'THREAT-1i',
        name: 'Share Vulnerability Information',
        description: 'Information on discovered cybersecurity vulnerabilities is shared with organization-defined stakeholders',
        objective: 'Communicate vulnerability findings to relevant parties.',
        maturityLevels: {
          MIL0: 'Vulnerability information is not shared.',
          MIL1: 'Vulnerability information is informally shared.',
          MIL2: 'Vulnerability information is systematically shared.',
          MIL3: 'Vulnerability information is automatically shared with secure communications.'
        }
      },
      {
        id: 'THREAT-1j',
        name: 'Monitor All Asset Vulnerability Sources',
        description: 'Cybersecurity vulnerability information sources that collectively address all IT and OT assets within the function are monitored',
        objective: 'Ensure comprehensive vulnerability monitoring.',
        maturityLevels: {
          MIL0: 'Not all asset vulnerability sources are monitored.',
          MIL1: 'Most asset vulnerability sources are monitored informally.',
          MIL2: 'All asset vulnerability sources are systematically monitored.',
          MIL3: 'All asset vulnerability sources are continuously monitored with automated tools.'
        }
      },
      {
        id: 'THREAT-1k',
        name: 'Perform Independent Vulnerability Assessments',
        description: 'Cybersecurity vulnerability assessments are performed by parties that are independent of the operations of the function',
        objective: 'Ensure objective vulnerability assessments.',
        maturityLevels: {
          MIL0: 'Independent assessments are not performed.',
          MIL1: 'Some assessments are performed by independent parties.',
          MIL2: 'Assessments are regularly performed by independent parties.',
          MIL3: 'Regular independent assessments are performed with continuous oversight.'
        }
      },
      {
        id: 'THREAT-1l',
        name: 'Verify Vulnerability Mitigation Effectiveness',
        description: 'Vulnerability monitoring activities include review to confirm that actions taken in response to cybersecurity vulnerabilities were effective',
        objective: 'Ensure vulnerabilities are actually remediated.',
        maturityLevels: {
          MIL0: 'Mitigation effectiveness is not verified.',
          MIL1: 'Mitigation effectiveness is informally verified.',
          MIL2: 'Mitigation effectiveness is systematically verified.',
          MIL3: 'Mitigation effectiveness is continuously verified with automated validation.'
        }
      },
      {
        id: 'THREAT-1m',
        name: 'Establish Vulnerability Reporting Mechanism',
        description: 'Mechanisms are established and maintained to receive and respond to reports from the public or external parties of potential vulnerabilities related to the organization\'s IT and OT assets, such as public-facing websites or mobile applications',
        objective: 'Enable external vulnerability reporting.',
        maturityLevels: {
          MIL0: 'No vulnerability reporting mechanism exists.',
          MIL1: 'An informal vulnerability reporting mechanism exists.',
          MIL2: 'A formal vulnerability reporting mechanism is established.',
          MIL3: 'A comprehensive vulnerability disclosure program with defined response procedures.'
        }
      },
      {
        id: 'THREAT-2a',
        name: 'Identify Threat Information Sources',
        description: 'Internal and external information sources to support threat management activities are identified, at least in an ad hoc manner',
        objective: 'Identify where threat information can be obtained.',
        maturityLevels: {
          MIL0: 'Threat information sources are not identified.',
          MIL1: 'Some threat sources are identified informally.',
          MIL2: 'Threat sources are systematically identified.',
          MIL3: 'Threat sources are comprehensively identified with automated discovery.'
        }
      },
      {
        id: 'THREAT-2b',
        name: 'Gather and Interpret Threat Information',
        description: 'Information about cybersecurity threats is gathered and interpreted for the function, at least in an ad hoc manner',
        objective: 'Collect and understand threat information relevant to the organization.',
        maturityLevels: {
          MIL0: 'Threat information is not gathered or interpreted.',
          MIL1: 'Threat information is gathered on an ad-hoc basis.',
          MIL2: 'Threat information is systematically gathered and interpreted.',
          MIL3: 'Threat information is continuously gathered and analyzed with context.'
        }
      },
      {
        id: 'THREAT-2c',
        name: 'Identify Threat Objectives',
        description: 'Threat objectives for the function are identified, at least in an ad hoc manner',
        objective: 'Understand what threat actors may be trying to achieve.',
        maturityLevels: {
          MIL0: 'Threat objectives are not identified.',
          MIL1: 'Some threat objectives are identified informally.',
          MIL2: 'Threat objectives are systematically identified.',
          MIL3: 'Threat objectives are continuously monitored and updated.'
        }
      },
      {
        id: 'THREAT-2d',
        name: 'Address Relevant Threats',
        description: 'Threats that are relevant to the delivery of the function are addressed, at least in an ad hoc manner',
        objective: 'Take action against identified threats.',
        maturityLevels: {
          MIL0: 'Threats are not addressed.',
          MIL1: 'Threats are addressed on an ad-hoc basis.',
          MIL2: 'Threats are systematically addressed.',
          MIL3: 'Threats are continuously monitored and addressed proactively.'
        }
      },
      {
        id: 'THREAT-2e',
        name: 'Establish Threat Profile',
        description: 'A threat profile for the function is established that includes threat objectives and additional threat characteristics (for example, threat actor types, motives, capabilities, and targets)',
        objective: 'Develop comprehensive understanding of threat landscape.',
        maturityLevels: {
          MIL0: 'No threat profile exists.',
          MIL1: 'A basic threat profile exists informally.',
          MIL2: 'A documented threat profile is established.',
          MIL3: 'A comprehensive threat profile is continuously updated based on threat intelligence.'
        }
      },
      {
        id: 'THREAT-2f',
        name: 'Monitor Threat Information Sources',
        description: 'Threat information sources that collectively address all components of the threat profile are prioritized and monitored',
        objective: 'Stay informed about relevant threats.',
        maturityLevels: {
          MIL0: 'Threat sources are not monitored.',
          MIL1: 'Some threat sources are monitored informally.',
          MIL2: 'Threat sources are systematically monitored.',
          MIL3: 'Threat sources are continuously monitored with real-time alerting.'
        }
      },
      {
        id: 'THREAT-2g',
        name: 'Analyze and Prioritize Threats',
        description: 'Identified threats are analyzed and prioritized and are addressed accordingly',
        objective: 'Focus on high-impact threats.',
        maturityLevels: {
          MIL0: 'Threats are not analyzed or prioritized.',
          MIL1: 'Threats are informally analyzed.',
          MIL2: 'Threats are systematically analyzed and prioritized.',
          MIL3: 'Threats are continuously analyzed with risk-based prioritization.'
        }
      },
      {
        id: 'THREAT-2h',
        name: 'Share Threat Information',
        description: 'Threat information is exchanged with stakeholders (for example, executives, operations staff, government, connected organizations, vendors, sector organizations, regulators, Information Sharing and Analysis Centers [ISACs])',
        objective: 'Communicate threat findings to relevant parties.',
        maturityLevels: {
          MIL0: 'Threat information is not shared.',
          MIL1: 'Threat information is informally shared.',
          MIL2: 'Threat information is systematically shared.',
          MIL3: 'Threat information is automatically shared with defined stakeholders securely.'
        }
      },
      {
        id: 'THREAT-2i',
        name: 'Update Threat Profile',
        description: 'The threat profile for the function is updated periodically and according to defined triggers, such as system changes and external events',
        objective: 'Keep threat profile current and relevant.',
        maturityLevels: {
          MIL0: 'Threat profile is not updated.',
          MIL1: 'Threat profile is updated informally.',
          MIL2: 'Threat profile is updated periodically.',
          MIL3: 'Threat profile is continuously updated with threat intelligence.'
        }
      },
      {
        id: 'THREAT-2j',
        name: 'Leverage Predefined States of Operation',
        description: 'Threat monitoring and response activities leverage and trigger predefined states of operation (SITUATION-3g)',
        objective: 'Use operational states to guide threat response.',
        maturityLevels: {
          MIL0: 'Predefined states of operation are not used.',
          MIL1: 'Some predefined states are informally used.',
          MIL2: 'Predefined states are systematically used.',
          MIL3: 'Predefined states automatically trigger threat response activities.'
        }
      },
      {
        id: 'THREAT-2k',
        name: 'Use Secure Near-Real-Time Communications',
        description: 'Secure, near-real-time methods are used for receiving and sharing threat information to enable rapid analysis and action',
        objective: 'Enable timely threat response.',
        maturityLevels: {
          MIL0: 'Near-real-time threat communications are not used.',
          MIL1: 'Some near-real-time communications are used informally.',
          MIL2: 'Secure near-real-time communications are systematically used.',
          MIL3: 'Automated secure near-real-time threat communications with analysis triggers.'
        }
      },
      {
        id: 'THREAT-5a',
        name: 'Document THREAT Domain Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the THREAT domain',
        objective: 'Formalize and communicate THREAT domain processes.',
        maturityLevels: {
          MIL0: 'No procedures are documented for THREAT activities.',
          MIL1: 'THREAT procedures are documented informally.',
          MIL2: 'THREAT procedures are formally documented.',
          MIL3: 'THREAT procedures are comprehensively documented and regularly reviewed.'
        }
      },
      {
        id: 'THREAT-5b',
        name: 'Provide Adequate Resources',
        description: 'Adequate resources (people, funding, and tools) are provided to support activities in the THREAT domain',
        objective: 'Ensure THREAT activities can be performed effectively.',
        maturityLevels: {
          MIL0: 'THREAT activities are under-resourced.',
          MIL1: 'Limited resources are allocated to THREAT activities.',
          MIL2: 'Resources are adequately allocated to THREAT activities.',
          MIL3: 'Resources are comprehensively allocated with continuous evaluation.'
        }
      },
      {
        id: 'THREAT-5c',
        name: 'Define Policy Requirements',
        description: 'Up-to-date policies or other organizational directives define requirements for activities in the THREAT domain',
        objective: 'Establish organizational expectations for THREAT activities.',
        maturityLevels: {
          MIL0: 'No policies define THREAT requirements.',
          MIL1: 'Policies informally define THREAT requirements.',
          MIL2: 'Formal policies define THREAT requirements.',
          MIL3: 'Comprehensive policies are established and regularly reviewed.'
        }
      },
      {
        id: 'THREAT-5d',
        name: 'Assign Responsibility and Authority',
        description: 'Responsibility, accountability, and authority for the performance of activities in the THREAT domain are assigned to personnel',
        objective: 'Clarify who is responsible for THREAT activities.',
        maturityLevels: {
          MIL0: 'Responsibility is not assigned.',
          MIL1: 'Responsibility is informally assigned.',
          MIL2: 'Responsibility is formally assigned with authority.',
          MIL3: 'Responsibility is clearly assigned with performance accountability.'
        }
      },
      {
        id: 'THREAT-5e',
        name: 'Ensure Personnel Have Required Skills',
        description: 'Personnel performing activities in the THREAT domain have the skills and knowledge needed to perform their assigned responsibilities',
        objective: 'Develop workforce competency in threat management.',
        maturityLevels: {
          MIL0: 'Personnel lack skills for THREAT activities.',
          MIL1: 'Some personnel have required skills.',
          MIL2: 'Personnel have adequate skills for THREAT activities.',
          MIL3: 'Personnel have comprehensive skills with continuous training.'
        }
      },
      {
        id: 'THREAT-5f',
        name: 'Evaluate and Track Effectiveness',
        description: 'The effectiveness of activities in the THREAT domain is evaluated and tracked',
        objective: 'Measure and improve THREAT domain performance.',
        maturityLevels: {
          MIL0: 'Effectiveness is not evaluated.',
          MIL1: 'Effectiveness is informally evaluated.',
          MIL2: 'Effectiveness is systematically evaluated.',
          MIL3: 'Effectiveness is continuously evaluated with comprehensive metrics.'
        }
      }
    ]
  },
  {
    id: 'RISK',
    name: 'Risk Management',
    description: 'Managing cybersecurity risks to organizational assets and operations through risk identification, analysis, mitigation, and governance.',
    practices: [
      {
        id: 'RISK-1a',
        name: 'Develop Risk Management Strategy',
        description: 'The organization has a strategy for cyber risk management, which may be developed and managed in an ad hoc manner',
        objective: 'Establish organizational approach to cybersecurity risk.',
        maturityLevels: {
          MIL0: 'No risk management strategy exists.',
          MIL1: 'Risk management strategy is informal and ad-hoc.',
          MIL2: 'A formal risk management strategy is documented.',
          MIL3: 'Risk management strategy is comprehensive and regularly reviewed.'
        }
      },
      {
        id: 'RISK-1b',
        name: 'Align Strategy with Program and Architecture',
        description: 'A strategy for cyber risk management is established and maintained in alignment with the organization\'s cybersecurity program strategy (PROGRAM-1b) and enterprise architecture',
        objective: 'Integrate risk management with overall cybersecurity program.',
        maturityLevels: {
          MIL0: 'Risk strategy is not aligned with program strategy.',
          MIL1: 'Risk strategy is informally aligned with program strategy.',
          MIL2: 'Risk strategy is formally aligned with program strategy.',
          MIL3: 'Risk strategy is continuously aligned and integrated across enterprise.'
        }
      },
      {
        id: 'RISK-1c',
        name: 'Establish Risk Management Program',
        description: 'The cyber risk management program is established and maintained to perform cyber risk management activities according to the cyber risk management strategy',
        objective: 'Implement organizational risk management program.',
        maturityLevels: {
          MIL0: 'No risk management program exists.',
          MIL1: 'Risk management program exists informally.',
          MIL2: 'Risk management program is formally established.',
          MIL3: 'Risk management program is comprehensive and continuously improved.'
        }
      },
      {
        id: 'RISK-1d',
        name: 'Communicate Risk Information',
        description: 'Information from RISK domain activities is communicated to relevant stakeholders',
        objective: 'Share risk information with decision-makers.',
        maturityLevels: {
          MIL0: 'Risk information is not communicated.',
          MIL1: 'Risk information is informally communicated.',
          MIL2: 'Risk information is systematically communicated.',
          MIL3: 'Risk information is automatically communicated to stakeholders with alerts.'
        }
      },
      {
        id: 'RISK-1e',
        name: 'Establish Risk Governance',
        description: 'Governance for the cyber risk management program is established and maintained',
        objective: 'Define oversight and decision-making for risk management.',
        maturityLevels: {
          MIL0: 'No governance for risk management exists.',
          MIL1: 'Informal governance exists for risk management.',
          MIL2: 'Formal governance is established for risk management.',
          MIL3: 'Comprehensive governance with clear roles and accountability.'
        }
      },
      {
        id: 'RISK-1f',
        name: 'Ensure Senior Management Sponsorship',
        description: 'Senior management sponsorship for the cyber risk management program is visible and active',
        objective: 'Secure leadership commitment to risk management.',
        maturityLevels: {
          MIL0: 'No senior management sponsorship exists.',
          MIL1: 'Senior management provides informal sponsorship.',
          MIL2: 'Senior management actively sponsors risk management.',
          MIL3: 'Executive leadership provides visible and active sponsorship with accountability.'
        }
      },
      {
        id: 'RISK-1g',
        name: 'Align with Mission and Objectives',
        description: 'The cyber risk management program aligns with the organization\'s mission and objectives',
        objective: 'Ensure risk management supports business goals.',
        maturityLevels: {
          MIL0: 'Risk management does not align with mission.',
          MIL1: 'Risk management is informally aligned with mission.',
          MIL2: 'Risk management is systematically aligned with mission.',
          MIL3: 'Risk management is continuously integrated with mission objectives.'
        }
      },
      {
        id: 'RISK-1h',
        name: 'Coordinate with Enterprise Risk Management',
        description: 'The cyber risk management program is coordinated with the organization\'s enterprise-wide risk management program',
        objective: 'Integrate cybersecurity risk into overall risk management.',
        maturityLevels: {
          MIL0: 'No coordination with enterprise risk management.',
          MIL1: 'Informal coordination with enterprise risk management.',
          MIL2: 'Formal coordination is established.',
          MIL3: 'Continuous coordination with integrated risk views.'
        }
      },
      {
        id: 'RISK-2a',
        name: 'Identify Cyber Risks',
        description: 'Cyber risks are identified, at least in an ad hoc manner',
        objective: 'Discover cybersecurity risks to the organization.',
        maturityLevels: {
          MIL0: 'Cyber risks are not identified.',
          MIL1: 'Cyber risks are identified on an ad-hoc basis.',
          MIL2: 'Cyber risks are systematically identified.',
          MIL3: 'Cyber risks are continuously identified with automated discovery.'
        }
      },
      {
        id: 'RISK-2b',
        name: 'Use Defined Risk Identification Method',
        description: 'A defined method is used to identify cyber risks',
        objective: 'Apply consistent methodology to risk identification.',
        maturityLevels: {
          MIL0: 'No defined method exists.',
          MIL1: 'Risk identification methods are informal.',
          MIL2: 'A defined risk identification method is used.',
          MIL3: 'A comprehensive risk identification methodology is continuously refined.'
        }
      },
      {
        id: 'RISK-2c',
        name: 'Involve Appropriate Stakeholders',
        description: 'Stakeholders from appropriate operations and business areas participate in the identification of cyber risks',
        objective: 'Engage cross-functional participation in risk identification.',
        maturityLevels: {
          MIL0: 'Stakeholders do not participate in risk identification.',
          MIL1: 'Limited stakeholder participation in risk identification.',
          MIL2: 'Appropriate stakeholders systematically participate.',
          MIL3: 'Cross-functional stakeholders continuously participate with structured input.'
        }
      },
      {
        id: 'RISK-2d',
        name: 'Consolidate Risks into Categories',
        description: 'Identified cyber risks are consolidated into categories (for example, data breaches, insider mistakes, ransomware, OT control takeover) to facilitate management at the category level',
        objective: 'Organize risks for effective management.',
        maturityLevels: {
          MIL0: 'Risks are not categorized.',
          MIL1: 'Risks are informally categorized.',
          MIL2: 'Risks are systematically categorized.',
          MIL3: 'Risks are continuously categorized with dynamic categories.'
        }
      },
      {
        id: 'RISK-2e',
        name: 'Document Risks in Risk Register',
        description: 'Cyber risk categories and cyber risks are documented in a risk register or other artifact',
        objective: 'Maintain authoritative record of identified risks.',
        maturityLevels: {
          MIL0: 'No risk register exists.',
          MIL1: 'Informal risk register or documentation.',
          MIL2: 'A formal risk register is maintained.',
          MIL3: 'A comprehensive risk register is maintained with automated updates.'
        }
      },
      {
        id: 'RISK-2f',
        name: 'Assign Risk Owners',
        description: 'Cyber risk categories and cyber risks are assigned to risk owners',
        objective: 'Establish accountability for risk management.',
        maturityLevels: {
          MIL0: 'Risk owners are not assigned.',
          MIL1: 'Risk owners are informally assigned.',
          MIL2: 'Risk owners are formally assigned.',
          MIL3: 'Risk owners are assigned with clear accountability and performance metrics.'
        }
      },
      {
        id: 'RISK-5a',
        name: 'Document RISK Domain Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the RISK domain',
        objective: 'Formalize and communicate RISK domain processes.',
        maturityLevels: {
          MIL0: 'No procedures documented for RISK activities.',
          MIL1: 'RISK procedures documented informally.',
          MIL2: 'RISK procedures formally documented.',
          MIL3: 'RISK procedures comprehensively documented and regularly reviewed.'
        }
      },
      {
        id: 'RISK-5b',
        name: 'Provide Adequate Resources',
        description: 'Adequate resources (people, funding, and tools) are provided to support activities in the RISK domain',
        objective: 'Ensure RISK activities can be performed effectively.',
        maturityLevels: {
          MIL0: 'RISK activities are under-resourced.',
          MIL1: 'Limited resources allocated to RISK.',
          MIL2: 'Resources adequately allocated to RISK.',
          MIL3: 'Resources comprehensively allocated with continuous evaluation.'
        }
      },
      {
        id: 'RISK-5c',
        name: 'Define Policy Requirements',
        description: 'Up-to-date policies or other organizational directives define requirements for activities in the RISK domain',
        objective: 'Establish organizational expectations for RISK activities.',
        maturityLevels: {
          MIL0: 'No policies define RISK requirements.',
          MIL1: 'Policies informally define RISK requirements.',
          MIL2: 'Formal policies define RISK requirements.',
          MIL3: 'Comprehensive policies established and regularly reviewed.'
        }
      },
      {
        id: 'RISK-5d',
        name: 'Assign Responsibility and Authority',
        description: 'Responsibility, accountability, and authority for the performance of activities in the RISK domain are assigned to personnel',
        objective: 'Clarify responsibility for RISK activities.',
        maturityLevels: {
          MIL0: 'Responsibility not assigned.',
          MIL1: 'Responsibility informally assigned.',
          MIL2: 'Responsibility formally assigned with authority.',
          MIL3: 'Responsibility assigned with performance accountability.'
        }
      },
      {
        id: 'RISK-5e',
        name: 'Ensure Personnel Have Required Skills',
        description: 'Personnel performing activities in the RISK domain have the skills and knowledge needed to perform their assigned responsibilities',
        objective: 'Develop workforce competency in risk management.',
        maturityLevels: {
          MIL0: 'Personnel lack required skills.',
          MIL1: 'Some personnel have required skills.',
          MIL2: 'Personnel have adequate skills for RISK.',
          MIL3: 'Personnel have comprehensive skills with continuous training.'
        }
      },
      {
        id: 'RISK-5f',
        name: 'Evaluate and Track Effectiveness',
        description: 'The effectiveness of activities in the RISK domain is evaluated and tracked',
        objective: 'Measure and improve RISK domain performance.',
        maturityLevels: {
          MIL0: 'Effectiveness not evaluated.',
          MIL1: 'Effectiveness informally evaluated.',
          MIL2: 'Effectiveness systematically evaluated.',
          MIL3: 'Effectiveness continuously evaluated with comprehensive metrics.'
        }
      }
    ]
  },
  {
    id: 'IAM',
    name: 'Identity and Access Management',
    description: 'Managing user identities and controlling access to organizational assets and data based on defined authorization policies.',
    practices: [
      {
        id: 'IAM-1a',
        name: 'Manage User Identities',
        description: 'User identities are created, maintained, and removed throughout the identity lifecycle',
        objective: 'Ensure only authorized users have active identities.',
        maturityLevels: {
          MIL0: 'Identity lifecycle is not managed.',
          MIL1: 'Identity management is performed on an ad-hoc basis.',
          MIL2: 'Identity lifecycle management follows documented procedures.',
          MIL3: 'Identity lifecycle is automated and continuously monitored.'
        }
      },
      {
        id: 'IAM-1b',
        name: 'Manage Access Rights',
        description: 'Access rights are granted and maintained according to authorized user roles and responsibilities',
        objective: 'Ensure appropriate access levels for user roles.',
        maturityLevels: {
          MIL0: 'Access rights are not managed systematically.',
          MIL1: 'Access rights are managed reactively.',
          MIL2: 'Access rights are managed according to documented procedures.',
          MIL3: 'Access rights are automatically managed with role-based access control.'
        }
      },
      {
        id: 'IAM-1c',
        name: 'Review and Revoke Access',
        description: 'Access rights are reviewed periodically and access is revoked when no longer authorized',
        objective: 'Remove unnecessary access rights.',
        maturityLevels: {
          MIL0: 'Access rights are not reviewed.',
          MIL1: 'Access rights are reviewed informally.',
          MIL2: 'Access rights are reviewed periodically.',
          MIL3: 'Access rights are continuously reviewed and automatically provisioned.'
        }
      },
      {
        id: 'IAM-5a',
        name: 'Document IAM Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the IAM domain',
        objective: 'Formalize and communicate IAM processes.',
        maturityLevels: {
          MIL0: 'No procedures documented for IAM.',
          MIL1: 'IAM procedures informally documented.',
          MIL2: 'IAM procedures formally documented.',
          MIL3: 'IAM procedures comprehensively documented and regularly reviewed.'
        }
      },
      {
        id: 'IAM-5b',
        name: 'Provide Adequate Resources',
        description: 'Adequate resources (people, funding, and tools) are provided to support activities in the IAM domain',
        objective: 'Ensure IAM activities can be performed effectively.',
        maturityLevels: {
          MIL0: 'IAM activities are under-resourced.',
          MIL1: 'Limited resources allocated to IAM.',
          MIL2: 'Resources adequately allocated to IAM.',
          MIL3: 'Resources comprehensively allocated with continuous evaluation.'
        }
      },
      {
        id: 'IAM-5c',
        name: 'Define Policy Requirements',
        description: 'Up-to-date policies or other organizational directives define requirements for activities in the IAM domain',
        objective: 'Establish organizational expectations for IAM.',
        maturityLevels: {
          MIL0: 'No policies define IAM requirements.',
          MIL1: 'Policies informally define IAM requirements.',
          MIL2: 'Formal policies define IAM requirements.',
          MIL3: 'Comprehensive policies established and regularly reviewed.'
        }
      }
    ]
  },
  {
    id: 'SA',
    name: 'Situational Awareness',
    description: 'Maintaining continuous awareness of the current cybersecurity state and operational environment through monitoring, analysis, and information sharing.',
    practices: [
      {
        id: 'SA-1a',
        name: 'Establish Monitoring Infrastructure',
        description: 'The infrastructure to support cybersecurity monitoring and event collection is established and maintained',
        objective: 'Create capabilities to monitor cybersecurity events.',
        maturityLevels: {
          MIL0: 'No monitoring infrastructure exists.',
          MIL1: 'Limited monitoring infrastructure exists.',
          MIL2: 'Monitoring infrastructure is formally established.',
          MIL3: 'Comprehensive monitoring infrastructure with automation and integration.'
        }
      },
      {
        id: 'SA-1b',
        name: 'Monitor for Cybersecurity Events',
        description: 'Monitoring is performed to detect cybersecurity events and anomalies',
        objective: 'Detect potential security incidents.',
        maturityLevels: {
          MIL0: 'Cybersecurity events are not monitored.',
          MIL1: 'Limited monitoring is performed reactively.',
          MIL2: 'Comprehensive monitoring follows documented procedures.',
          MIL3: 'Continuous automated monitoring with real-time alerting.'
        }
      },
      {
        id: 'SA-2a',
        name: 'Analyze Cybersecurity Events',
        description: 'Collected cybersecurity events are analyzed to identify potential incidents',
        objective: 'Distinguish normal activity from security incidents.',
        maturityLevels: {
          MIL0: 'Events are not analyzed.',
          MIL1: 'Events are analyzed informally.',
          MIL2: 'Events are systematically analyzed.',
          MIL3: 'Events are continuously analyzed with automated correlation.'
        }
      },
      {
        id: 'SA-5a',
        name: 'Document SA Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the SA domain',
        objective: 'Formalize and communicate SA processes.',
        maturityLevels: {
          MIL0: 'No procedures documented for SA.',
          MIL1: 'SA procedures informally documented.',
          MIL2: 'SA procedures formally documented.',
          MIL3: 'SA procedures comprehensively documented and regularly reviewed.'
        }
      },
      {
        id: 'SA-5b',
        name: 'Provide Adequate Resources',
        description: 'Adequate resources (people, funding, and tools) are provided to support activities in the SA domain',
        objective: 'Ensure SA activities can be performed effectively.',
        maturityLevels: {
          MIL0: 'SA activities are under-resourced.',
          MIL1: 'Limited resources allocated to SA.',
          MIL2: 'Resources adequately allocated to SA.',
          MIL3: 'Resources comprehensively allocated with continuous evaluation.'
        }
      }
    ]
  },
  {
    id: 'ISR',
    name: 'Information Sharing and Communications',
    description: 'Sharing cybersecurity information effectively within and outside the organization to enable coordinated response and improvement.',
    practices: [
      {
        id: 'ISR-1a',
        name: 'Share Cybersecurity Information',
        description: 'Cybersecurity information is shared with internal stakeholders who need to know',
        objective: 'Communicate cybersecurity status internally.',
        maturityLevels: {
          MIL0: 'Cybersecurity information is not shared.',
          MIL1: 'Cybersecurity information is informally shared.',
          MIL2: 'Cybersecurity information is systematically shared.',
          MIL3: 'Cybersecurity information is automatically shared with defined stakeholders.'
        }
      },
      {
        id: 'ISR-1b',
        name: 'Share External Cybersecurity Information',
        description: 'Cybersecurity information is shared with external organizations and sectors as appropriate',
        objective: 'Participate in information sharing with external entities.',
        maturityLevels: {
          MIL0: 'No external information sharing occurs.',
          MIL1: 'External information sharing is informal.',
          MIL2: 'External information sharing follows procedures.',
          MIL3: 'External information sharing is systematic with multiple channels.'
        }
      },
      {
        id: 'ISR-5a',
        name: 'Document ISR Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the ISR domain',
        objective: 'Formalize and communicate ISR processes.',
        maturityLevels: {
          MIL0: 'No procedures documented for ISR.',
          MIL1: 'ISR procedures informally documented.',
          MIL2: 'ISR procedures formally documented.',
          MIL3: 'ISR procedures comprehensively documented and regularly reviewed.'
        }
      }
    ]
  },
  {
    id: 'EDR',
    name: 'Event and Incident Response, Continuity of Operations',
    description: 'Detecting, analyzing, responding to cybersecurity events and incidents while maintaining operational continuity.',
    practices: [
      {
        id: 'EDR-1a',
        name: 'Establish Incident Response Program',
        description: 'An incident response program is established to prepare for and respond to cybersecurity incidents',
        objective: 'Create capability to handle security incidents.',
        maturityLevels: {
          MIL0: 'No incident response program exists.',
          MIL1: 'Incident response program is informal.',
          MIL2: 'Incident response program is formally established.',
          MIL3: 'Comprehensive incident response program with continuous improvement.'
        }
      },
      {
        id: 'EDR-1b',
        name: 'Analyze Cybersecurity Incidents',
        description: 'Cybersecurity incidents are analyzed to determine their impact and response actions',
        objective: 'Understand incident characteristics and impact.',
        maturityLevels: {
          MIL0: 'Incidents are not analyzed.',
          MIL1: 'Incidents are analyzed informally.',
          MIL2: 'Incidents are systematically analyzed.',
          MIL3: 'Incidents are automatically analyzed with detailed forensics.'
        }
      },
      {
        id: 'EDR-1c',
        name: 'Respond to Cybersecurity Incidents',
        description: 'Response actions are taken to contain, remediate, and recover from cybersecurity incidents',
        objective: 'Mitigate incident impact.',
        maturityLevels: {
          MIL0: 'No incident response actions are taken.',
          MIL1: 'Incident response is ad-hoc.',
          MIL2: 'Incident response follows procedures.',
          MIL3: 'Incident response is automated with coordinated actions.'
        }
      },
      {
        id: 'EDR-2a',
        name: 'Establish Continuity of Operations Program',
        description: 'A continuity of operations program is established to maintain critical functions during and after cybersecurity incidents',
        objective: 'Maintain operational continuity during incidents.',
        maturityLevels: {
          MIL0: 'No continuity program exists.',
          MIL1: 'Continuity program is informal.',
          MIL2: 'Continuity program is formally established.',
          MIL3: 'Comprehensive continuity program with regular testing.'
        }
      },
      {
        id: 'EDR-5a',
        name: 'Document EDR Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the EDR domain',
        objective: 'Formalize and communicate EDR processes.',
        maturityLevels: {
          MIL0: 'No procedures documented for EDR.',
          MIL1: 'EDR procedures informally documented.',
          MIL2: 'EDR procedures formally documented.',
          MIL3: 'EDR procedures comprehensively documented and regularly reviewed.'
        }
      }
    ]
  },
  {
    id: 'SCM',
    name: 'Supply Chain and External Dependencies Management',
    description: 'Managing cybersecurity risks from supply chain, third-party services, and external dependencies.',
    practices: [
      {
        id: 'SCM-1a',
        name: 'Identify External Dependencies',
        description: 'External dependencies and supply chain risks are identified',
        objective: 'Understand organizational dependencies on external entities.',
        maturityLevels: {
          MIL0: 'External dependencies are not identified.',
          MIL1: 'Some external dependencies are identified.',
          MIL2: 'External dependencies are systematically identified.',
          MIL3: 'External dependencies are comprehensively identified and continuously monitored.'
        }
      },
      {
        id: 'SCM-1b',
        name: 'Evaluate Third-Party Cybersecurity Practices',
        description: 'The cybersecurity practices of third-party service providers are evaluated',
        objective: 'Assess security posture of external providers.',
        maturityLevels: {
          MIL0: 'Third-party practices are not evaluated.',
          MIL1: 'Third-party practices are informally evaluated.',
          MIL2: 'Third-party practices are systematically evaluated.',
          MIL3: 'Third-party practices are continuously monitored and assessed.'
        }
      },
      {
        id: 'SCM-5a',
        name: 'Document SCM Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the SCM domain',
        objective: 'Formalize and communicate SCM processes.',
        maturityLevels: {
          MIL0: 'No procedures documented for SCM.',
          MIL1: 'SCM procedures informally documented.',
          MIL2: 'SCM procedures formally documented.',
          MIL3: 'SCM procedures comprehensively documented and regularly reviewed.'
        }
      }
    ]
  },
  {
    id: 'WM',
    name: 'Workforce Management',
    description: 'Managing human resources related to cybersecurity functions including recruitment, training, and awareness.',
    practices: [
      {
        id: 'WM-1a',
        name: 'Recruit Cybersecurity Personnel',
        description: 'Cybersecurity personnel with appropriate skills are recruited and hired',
        objective: 'Build workforce with cybersecurity expertise.',
        maturityLevels: {
          MIL0: 'Cybersecurity staffing is not prioritized.',
          MIL1: 'Cybersecurity positions are filled on an ad-hoc basis.',
          MIL2: 'Cybersecurity personnel are recruited systematically.',
          MIL3: 'Cybersecurity recruitment is strategic with competitive practices.'
        }
      },
      {
        id: 'WM-1b',
        name: 'Provide Cybersecurity Training',
        description: 'Cybersecurity training is provided to workforce members',
        objective: 'Develop cybersecurity competency across organization.',
        maturityLevels: {
          MIL0: 'No cybersecurity training is provided.',
          MIL1: 'Limited cybersecurity training is provided.',
          MIL2: 'Cybersecurity training is systematically provided.',
          MIL3: 'Comprehensive cybersecurity training program with continuous updates.'
        }
      },
      {
        id: 'WM-1c',
        name: 'Raise Cybersecurity Awareness',
        description: 'Cybersecurity awareness and cultural initiatives are maintained',
        objective: 'Foster security-conscious organizational culture.',
        maturityLevels: {
          MIL0: 'No cybersecurity awareness initiatives exist.',
          MIL1: 'Limited awareness initiatives are performed.',
          MIL2: 'Cybersecurity awareness initiatives are systematic.',
          MIL3: 'Comprehensive cybersecurity awareness program integrated into culture.'
        }
      },
      {
        id: 'WM-5a',
        name: 'Document WM Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the WM domain',
        objective: 'Formalize and communicate WM processes.',
        maturityLevels: {
          MIL0: 'No procedures documented for WM.',
          MIL1: 'WM procedures informally documented.',
          MIL2: 'WM procedures formally documented.',
          MIL3: 'WM procedures comprehensively documented and regularly reviewed.'
        }
      }
    ]
  },
  {
    id: 'CM',
    name: 'Cybersecurity Program Management',
    description: 'Establishing and maintaining the overall cybersecurity program, governance, and strategic direction.',
    practices: [
      {
        id: 'CM-1a',
        name: 'Develop Cybersecurity Program Strategy',
        description: 'The organization develops and maintains a cybersecurity program strategy',
        objective: 'Establish overall cybersecurity direction.',
        maturityLevels: {
          MIL0: 'No cybersecurity program strategy exists.',
          MIL1: 'Cybersecurity program strategy is informal.',
          MIL2: 'Cybersecurity program strategy is formally documented.',
          MIL3: 'Cybersecurity program strategy is comprehensive and regularly reviewed.'
        }
      },
      {
        id: 'CM-1b',
        name: 'Establish Cybersecurity Program',
        description: 'A cybersecurity program is established and maintained',
        objective: 'Create organizational cybersecurity program.',
        maturityLevels: {
          MIL0: 'No cybersecurity program exists.',
          MIL1: 'Cybersecurity program exists informally.',
          MIL2: 'Cybersecurity program is formally established.',
          MIL3: 'Cybersecurity program is comprehensive and continuously improved.'
        }
      },
      {
        id: 'CM-1c',
        name: 'Establish Cybersecurity Governance',
        description: 'Governance structures and processes for the cybersecurity program are established',
        objective: 'Define cybersecurity decision-making authority.',
        maturityLevels: {
          MIL0: 'No cybersecurity governance exists.',
          MIL1: 'Cybersecurity governance is informal.',
          MIL2: 'Cybersecurity governance is formally established.',
          MIL3: 'Cybersecurity governance is comprehensive with clear accountability.'
        }
      },
      {
        id: 'CM-1d',
        name: 'Ensure Senior Leadership Commitment',
        description: 'Senior leadership demonstrates visible commitment to cybersecurity',
        objective: 'Secure leadership support for cybersecurity.',
        maturityLevels: {
          MIL0: 'Senior leadership does not support cybersecurity.',
          MIL1: 'Senior leadership provides informal support.',
          MIL2: 'Senior leadership actively supports cybersecurity.',
          MIL3: 'Senior leadership demonstrates visible and active commitment.'
        }
      },
      {
        id: 'CM-1e',
        name: 'Develop Cybersecurity Architecture',
        description: 'A cybersecurity architecture is developed and maintained',
        objective: 'Define cybersecurity technical framework.',
        maturityLevels: {
          MIL0: 'No cybersecurity architecture exists.',
          MIL1: 'Cybersecurity architecture is informal.',
          MIL2: 'Cybersecurity architecture is formally documented.',
          MIL3: 'Cybersecurity architecture is comprehensive and continuously updated.'
        }
      },
      {
        id: 'CM-5a',
        name: 'Document CM Procedures',
        description: 'Documented procedures are established, followed, and maintained for activities in the CM domain',
        objective: 'Formalize and communicate CM processes.',
        maturityLevels: {
          MIL0: 'No procedures documented for CM.',
          MIL1: 'CM procedures informally documented.',
          MIL2: 'CM procedures formally documented.',
          MIL3: 'CM procedures comprehensively documented and regularly reviewed.'
        }
      },
      {
        id: 'CM-5b',
        name: 'Provide Adequate Resources',
        description: 'Adequate resources (people, funding, and tools) are provided to support the cybersecurity program',
        objective: 'Ensure cybersecurity program can be executed.',
        maturityLevels: {
          MIL0: 'Cybersecurity program is severely under-resourced.',
          MIL1: 'Limited resources allocated to cybersecurity.',
          MIL2: 'Resources adequately allocated to cybersecurity program.',
          MIL3: 'Resources comprehensively allocated with continuous evaluation.'
        }
      },
      {
        id: 'CM-5c',
        name: 'Define Policy Framework',
        description: 'An organizational policy framework for cybersecurity is established and maintained',
        objective: 'Establish comprehensive cybersecurity policies.',
        maturityLevels: {
          MIL0: 'No cybersecurity policy framework exists.',
          MIL1: 'Limited cybersecurity policies exist informally.',
          MIL2: 'Cybersecurity policy framework is formally established.',
          MIL3: 'Comprehensive cybersecurity policy framework with regular review.'
        }
      },
      {
        id: 'CM-5d',
        name: 'Assign Accountability',
        description: 'Responsibility and accountability for the cybersecurity program are assigned to personnel',
        objective: 'Clarify cybersecurity leadership roles.',
        maturityLevels: {
          MIL0: 'No accountability assigned for cybersecurity.',
          MIL1: 'Accountability informally assigned.',
          MIL2: 'Accountability formally assigned.',
          MIL3: 'Clear accountability with defined metrics and regular reporting.'
        }
      },
      {
        id: 'CM-5e',
        name: 'Develop Organizational Capabilities',
        description: 'Organizational capabilities to execute the cybersecurity program are developed and maintained',
        objective: 'Build organizational cybersecurity capabilities.',
        maturityLevels: {
          MIL0: 'Cybersecurity capabilities are not developed.',
          MIL1: 'Limited cybersecurity capabilities exist.',
          MIL2: 'Cybersecurity capabilities are systematically developed.',
          MIL3: 'Comprehensive cybersecurity capabilities with continuous development.'
        }
      },
      {
        id: 'CM-5f',
        name: 'Measure Program Performance',
        description: 'The performance of the cybersecurity program is measured and evaluated',
        objective: 'Assess and improve cybersecurity program effectiveness.',
        maturityLevels: {
          MIL0: 'Program performance is not measured.',
          MIL1: 'Program performance is informally measured.',
          MIL2: 'Program performance is systematically measured.',
          MIL3: 'Program performance is continuously measured with continuous improvement.'
        }
      }
    ]
  }
];
