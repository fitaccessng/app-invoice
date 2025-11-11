// Compliance framework mappings
export const COMPLIANCE_FRAMEWORKS = {
  NDPA: {
    id: 'ndpa',
    name: 'Nigeria Data Protection Act (NDPA) 2023',
    description: 'Data protection and privacy compliance',
    requirements: [
      'Data Processing Lawfulness',
      'Consent Management',
      'Data Subject Rights',
      'Data Breach Notification',
      'Data Protection Impact Assessment',
      'Privacy by Design',
      'Cross-border Data Transfer',
      'Data Retention Policies'
    ]
  },
  ISO_27001: {
    id: 'iso_27001',
    name: 'ISO 27001:2022',
    description: 'Information Security Management System',
    requirements: [
      'Information Security Policy',
      'Risk Assessment and Treatment',
      'Asset Management',
      'Access Control',
      'Cryptography',
      'Physical and Environmental Security',
      'Operations Security',
      'Communications Security',
      'System Acquisition and Development',
      'Supplier Relationships',
      'Incident Management',
      'Business Continuity',
      'Compliance'
    ]
  },
  ISO_27701: {
    id: 'iso_27701',
    name: 'ISO 27701:2019',
    description: 'Privacy Information Management System',
    requirements: [
      'Privacy Policy',
      'Privacy Risk Management',
      'Data Processing Records',
      'Privacy Impact Assessment',
      'Data Subject Rights Management',
      'Privacy by Design and Default',
      'International Data Transfers',
      'Data Breach Management'
    ]
  },
  CAMA: {
    id: 'cama',
    name: 'Companies and Allied Matters Act (CAMA) 2020',
    description: 'Corporate governance and compliance',
    requirements: [
      'Company Registration',
      'Director Responsibilities',
      'Shareholder Rights',
      'Financial Reporting',
      'Record Keeping',
      'Annual Returns',
      'Beneficial Ownership',
      'Corporate Governance'
    ]
  },
  NDEPS: {
    id: 'ndeps',
    name: 'Nigeria Digital Economy and E-governance Act 2020',
    description: 'Digital economy and e-governance framework',
    requirements: [
      'Digital Infrastructure',
      'E-governance Services',
      'Digital Identity',
      'Electronic Transactions',
      'Digital Rights',
      'Cybersecurity',
      'Data Localization',
      'Innovation and Development'
    ]
  }
};

export const getComplianceFramework = (id) => {
  return COMPLIANCE_FRAMEWORKS[id.toUpperCase()] || null;
};

export const getAllFrameworks = () => {
  return Object.values(COMPLIANCE_FRAMEWORKS);
};

// Compliance status types
export const COMPLIANCE_STATUS = {
  COMPLIANT: 'compliant',
  PENDING: 'pending',
  NON_COMPLIANT: 'non_compliant',
  REVIEW_REQUIRED: 'review_required',
  EXPIRED: 'expired'
};

export const getStatusColor = (status) => {
  const colors = {
    [COMPLIANCE_STATUS.COMPLIANT]: 'green',
    [COMPLIANCE_STATUS.PENDING]: 'yellow',
    [COMPLIANCE_STATUS.NON_COMPLIANT]: 'red',
    [COMPLIANCE_STATUS.REVIEW_REQUIRED]: 'orange',
    [COMPLIANCE_STATUS.EXPIRED]: 'red'
  };
  return colors[status] || 'gray';
};

export const getStatusLabel = (status) => {
  const labels = {
    [COMPLIANCE_STATUS.COMPLIANT]: 'Compliant',
    [COMPLIANCE_STATUS.PENDING]: 'Pending Review',
    [COMPLIANCE_STATUS.NON_COMPLIANT]: 'Non-Compliant',
    [COMPLIANCE_STATUS.REVIEW_REQUIRED]: 'Review Required',
    [COMPLIANCE_STATUS.EXPIRED]: 'Expired'
  };
  return labels[status] || 'Unknown';
};

// Evidence types
export const EVIDENCE_TYPES = {
  POLICY: 'policy',
  PROCEDURE: 'procedure',
  RECORD: 'record',
  CERTIFICATE: 'certificate',
  ASSESSMENT: 'assessment',
  TRAINING: 'training',
  AUDIT_REPORT: 'audit_report',
  LICENSE: 'license'
};

export const getEvidenceTypeLabel = (type) => {
  const labels = {
    [EVIDENCE_TYPES.POLICY]: 'Policy Document',
    [EVIDENCE_TYPES.PROCEDURE]: 'Procedure',
    [EVIDENCE_TYPES.RECORD]: 'Record',
    [EVIDENCE_TYPES.CERTIFICATE]: 'Certificate',
    [EVIDENCE_TYPES.ASSESSMENT]: 'Assessment',
    [EVIDENCE_TYPES.TRAINING]: 'Training Record',
    [EVIDENCE_TYPES.AUDIT_REPORT]: 'Audit Report',
    [EVIDENCE_TYPES.LICENSE]: 'License'
  };
  return labels[type] || 'Document';
};

// Audit frequency
export const AUDIT_FREQUENCY = {
  CONTINUOUS: 'continuous',
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  QUARTERLY: 'quarterly',
  SEMI_ANNUALLY: 'semi_annually',
  ANNUALLY: 'annually'
};

export const getFrequencyLabel = (frequency) => {
  const labels = {
    [AUDIT_FREQUENCY.CONTINUOUS]: 'Continuous',
    [AUDIT_FREQUENCY.DAILY]: 'Daily',
    [AUDIT_FREQUENCY.WEEKLY]: 'Weekly',
    [AUDIT_FREQUENCY.MONTHLY]: 'Monthly',
    [AUDIT_FREQUENCY.QUARTERLY]: 'Quarterly',
    [AUDIT_FREQUENCY.SEMI_ANNUALLY]: 'Semi-Annually',
    [AUDIT_FREQUENCY.ANNUALLY]: 'Annually'
  };
  return labels[frequency] || 'Unknown';
};

// Risk levels
export const RISK_LEVELS = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
  NEGLIGIBLE: 'negligible'
};

export const getRiskColor = (level) => {
  const colors = {
    [RISK_LEVELS.CRITICAL]: 'red',
    [RISK_LEVELS.HIGH]: 'orange',
    [RISK_LEVELS.MEDIUM]: 'yellow',
    [RISK_LEVELS.LOW]: 'blue',
    [RISK_LEVELS.NEGLIGIBLE]: 'green'
  };
  return colors[level] || 'gray';
};

// Generate compliance report data
export const generateComplianceReport = (frameworkId, status = COMPLIANCE_STATUS.COMPLIANT) => {
  const framework = getComplianceFramework(frameworkId);
  if (!framework) return null;

  return {
    framework: framework.name,
    status,
    lastVerified: new Date().toISOString(),
    requirements: framework.requirements.map(req => ({
      name: req,
      status: Math.random() > 0.1 ? COMPLIANCE_STATUS.COMPLIANT : COMPLIANCE_STATUS.PENDING,
      lastChecked: new Date().toISOString(),
      evidence: []
    })),
    overallScore: Math.floor(Math.random() * 20) + 80, // 80-100%
    nextReview: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString() // 90 days
  };
};