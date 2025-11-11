import React, { useState, useMemo } from 'react';
import { 
  FileText,
  Upload,
  Download,
  Search,
  Filter,
  Calendar,
  Clock,
  Shield,
  AlertTriangle,
  CheckCircle,
  Eye,
  Edit,
  Trash2,
  Plus,
  X,
  Tag,
  User,
  Building,
  Globe,
  Lock,
  Unlock
} from 'lucide-react';
import Card from '../../components/Card';

const AuditReports = () => {
  const [reports, setReports] = useState([
    {
      id: 1,
      title: 'NDPA Compliance Audit Report - Q4 2024',
      description: 'Comprehensive audit of data protection practices and compliance with Nigeria Data Protection Act requirements.',
      auditType: 'compliance',
      framework: 'NDPA',
      status: 'completed',
      severity: 'medium',
      auditDate: '2024-11-10T09:00:00Z',
      submittedDate: '2024-11-15T16:30:00Z',
      auditedBy: 'External Auditor - DataProtect Nigeria Ltd.',
      auditor: {
        name: 'Bola Adeyemi',
        company: 'DataProtect Nigeria Ltd.',
        certification: 'CISA, CISM',
        email: 'bola.adeyemi@dataprotect.ng'
      },
      findings: {
        total: 12,
        critical: 0,
        high: 2,
        medium: 4,
        low: 6
      },
      complianceScore: 87,
      recommendations: 8,
      departments: ['IT Security', 'Legal', 'Operations'],
      attachments: [
        { name: 'NDPA_Audit_Report_Full.pdf', size: '4.2 MB', type: 'report' },
        { name: 'Executive_Summary.pdf', size: '1.5 MB', type: 'summary' },
        { name: 'Remediation_Plan.xlsx', size: '856 KB', type: 'plan' },
        { name: 'Evidence_Package.zip', size: '12.3 MB', type: 'evidence' }
      ],
      tags: ['data-protection', 'privacy', 'quarterly', 'external'],
      nextAudit: '2025-02-15T00:00:00Z',
      isConfidential: false
    },
    {
      id: 2,
      title: 'NITDA IT Governance Framework Assessment',
      description: 'Assessment of IT governance practices against NITDA guidelines and international best practices.',
      auditType: 'governance',
      framework: 'NITDA',
      status: 'in-progress',
      severity: 'high',
      auditDate: '2024-11-05T10:00:00Z',
      submittedDate: null,
      auditedBy: 'Internal Audit Team',
      auditor: {
        name: 'Kehinde Ogundimu',
        company: 'Internal Audit',
        certification: 'CIA, CISA',
        email: 'kehinde.ogundimu@company.com'
      },
      findings: {
        total: 0, // In progress
        critical: 0,
        high: 0,
        medium: 0,
        low: 0
      },
      complianceScore: null,
      recommendations: 0,
      departments: ['IT Administration', 'Governance', 'Risk Management'],
      attachments: [
        { name: 'Audit_Checklist.pdf', size: '2.1 MB', type: 'checklist' },
        { name: 'Initial_Findings.docx', size: '645 KB', type: 'draft' }
      ],
      tags: ['governance', 'nitda', 'internal', 'ongoing'],
      nextAudit: null,
      isConfidential: true
    },
    {
      id: 3,
      title: 'ISO 27001 Information Security Management Audit',
      description: 'Annual ISO 27001 compliance audit covering information security management systems and controls.',
      auditType: 'security',
      framework: 'ISO 27001',
      status: 'completed',
      severity: 'high',
      auditDate: '2024-10-20T08:00:00Z',
      submittedDate: '2024-10-28T14:20:00Z',
      auditedBy: 'External Auditor - SecureAudit Pro',
      auditor: {
        name: 'Dr. James Mitchell',
        company: 'SecureAudit Pro International',
        certification: 'ISO 27001 Lead Auditor, CISSP',
        email: 'james.mitchell@secureaudit.com'
      },
      findings: {
        total: 18,
        critical: 1,
        high: 3,
        medium: 8,
        low: 6
      },
      complianceScore: 78,
      recommendations: 15,
      departments: ['IT Security', 'Infrastructure', 'HR', 'Legal'],
      attachments: [
        { name: 'ISO27001_Audit_Report_2024.pdf', size: '6.8 MB', type: 'report' },
        { name: 'Certificate_Assessment.pdf', size: '1.2 MB', type: 'certificate' },
        { name: 'Gap_Analysis.xlsx', size: '1.1 MB', type: 'analysis' },
        { name: 'Action_Plan.pdf', size: '2.4 MB', type: 'plan' }
      ],
      tags: ['security', 'iso27001', 'annual', 'certification'],
      nextAudit: '2025-10-20T00:00:00Z',
      isConfidential: true
    },
    {
      id: 4,
      title: 'Financial Systems Audit - Tax Computation Engine',
      description: 'Specialized audit of the tax computation engine for accuracy, compliance, and regulatory adherence.',
      auditType: 'financial',
      framework: 'FIRS Guidelines',
      status: 'completed',
      severity: 'critical',
      auditDate: '2024-09-15T09:30:00Z',
      submittedDate: '2024-09-25T11:45:00Z',
      auditedBy: 'External Auditor - TaxAudit Nigeria',
      auditor: {
        name: 'Folake Adebayo',
        company: 'TaxAudit Nigeria Ltd.',
        certification: 'ACA, ACTI',
        email: 'folake.adebayo@taxaudit.ng'
      },
      findings: {
        total: 8,
        critical: 2,
        high: 1,
        medium: 3,
        low: 2
      },
      complianceScore: 92,
      recommendations: 6,
      departments: ['Tax Engine Team', 'Finance', 'Quality Assurance'],
      attachments: [
        { name: 'Tax_Engine_Audit_Report.pdf', size: '5.3 MB', type: 'report' },
        { name: 'Algorithm_Validation.pdf', size: '3.1 MB', type: 'validation' },
        { name: 'Test_Results.xlsx', size: '2.8 MB', type: 'results' }
      ],
      tags: ['financial', 'tax-engine', 'firs', 'critical'],
      nextAudit: '2025-03-15T00:00:00Z',
      isConfidential: false
    },
    {
      id: 5,
      title: 'Operational Risk Assessment Audit',
      description: 'Comprehensive assessment of operational risks across all business units and mitigation strategies.',
      auditType: 'risk',
      framework: 'COSO Framework',
      status: 'scheduled',
      severity: 'medium',
      auditDate: '2024-12-01T08:00:00Z',
      submittedDate: null,
      auditedBy: 'Internal Risk Assessment Team',
      auditor: {
        name: 'Adamu Hassan',
        company: 'Internal Risk Management',
        certification: 'FRM, PRM',
        email: 'adamu.hassan@company.com'
      },
      findings: {
        total: 0,
        critical: 0,
        high: 0,
        medium: 0,
        low: 0
      },
      complianceScore: null,
      recommendations: 0,
      departments: ['Risk Management', 'Operations', 'Finance', 'IT'],
      attachments: [
        { name: 'Risk_Assessment_Plan.pdf', size: '1.8 MB', type: 'plan' }
      ],
      tags: ['risk', 'operational', 'internal', 'scheduled'],
      nextAudit: null,
      isConfidential: false
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [frameworkFilter, setFrameworkFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);

  const statusOptions = [
    { value: 'all', label: 'All Statuses', count: reports.length },
    { value: 'completed', label: 'Completed', count: reports.filter(r => r.status === 'completed').length },
    { value: 'in-progress', label: 'In Progress', count: reports.filter(r => r.status === 'in-progress').length },
    { value: 'scheduled', label: 'Scheduled', count: reports.filter(r => r.status === 'scheduled').length }
  ];

  const frameworks = [...new Set(reports.map(r => r.framework))];
  const severities = ['critical', 'high', 'medium', 'low'];

  const filteredReports = useMemo(() => {
    return reports.filter(report => {
      const matchesSearch = !searchQuery || 
        report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.auditedBy.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
      const matchesFramework = frameworkFilter === 'all' || report.framework === frameworkFilter;
      const matchesSeverity = severityFilter === 'all' || report.severity === severityFilter;
      
      return matchesSearch && matchesStatus && matchesFramework && matchesSeverity;
    });
  }, [reports, searchQuery, statusFilter, frameworkFilter, severityFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/20';
      case 'in-progress':
        return 'text-blue-700 bg-blue-100 dark:text-blue-300 dark:bg-blue-900/20';
      case 'scheduled':
        return 'text-yellow-700 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/20';
      default:
        return 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-900/20';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-900/20';
      case 'high':
        return 'text-orange-700 bg-orange-100 dark:text-orange-300 dark:bg-orange-900/20';
      case 'medium':
        return 'text-yellow-700 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/20';
      case 'low':
        return 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/20';
      default:
        return 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-blue-600" />;
      case 'scheduled':
        return <Calendar className="w-4 h-4 text-yellow-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not scheduled';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getFileTypeIcon = (type) => {
    switch (type) {
      case 'report':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'summary':
        return <FileText className="w-4 h-4 text-green-600" />;
      case 'plan':
        return <FileText className="w-4 h-4 text-orange-600" />;
      case 'evidence':
        return <FileText className="w-4 h-4 text-purple-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Audit Reports
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Manage compliance audits, findings, and regulatory reports
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export All
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Upload Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Reports</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {reports.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Completed</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {reports.filter(r => r.status === 'completed').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Critical Findings</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {reports.reduce((sum, r) => sum + r.findings.critical, 0)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">In Progress</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {reports.filter(r => r.status === 'in-progress').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Avg Compliance</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {Math.round(reports.filter(r => r.complianceScore).reduce((sum, r, i, arr) => sum + r.complianceScore / arr.length, 0))}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search reports by title, description, or auditor..."
              className="input-primary pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-primary"
          >
            {statusOptions.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label} ({status.count})
              </option>
            ))}
          </select>

          <select
            value={frameworkFilter}
            onChange={(e) => setFrameworkFilter(e.target.value)}
            className="input-primary"
          >
            <option value="all">All Frameworks</option>
            {frameworks.map((framework) => (
              <option key={framework} value={framework}>
                {framework}
              </option>
            ))}
          </select>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="input-primary"
          >
            <option value="all">All Severities</option>
            {severities.map((severity) => (
              <option key={severity} value={severity}>
                {severity.charAt(0).toUpperCase() + severity.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Reports List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredReports.map((report) => (
          <Card key={report.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {getStatusIcon(report.status)}
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 line-clamp-1">
                    {report.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {report.framework} • {report.auditType}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {report.isConfidential && (
                  <Lock className="w-4 h-4 text-red-600" title="Confidential" />
                )}
                <button
                  onClick={() => {
                    setSelectedReport(report);
                    setShowReportModal(true);
                  }}
                  className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                  title="View Details"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
              {report.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                {report.status.replace('-', ' ').charAt(0).toUpperCase() + report.status.replace('-', ' ').slice(1)}
              </span>
              
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(report.severity)}`}>
                {report.severity.toUpperCase()}
              </span>
              
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                {report.framework}
              </span>
            </div>

            {report.status === 'completed' && (
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Compliance Score</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${report.complianceScore}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{report.complianceScore}%</span>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Findings</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {report.findings.total}
                    </span>
                    <div className="flex gap-1">
                      {report.findings.critical > 0 && (
                        <span className="w-2 h-2 bg-red-600 rounded-full" title={`${report.findings.critical} Critical`} />
                      )}
                      {report.findings.high > 0 && (
                        <span className="w-2 h-2 bg-orange-600 rounded-full" title={`${report.findings.high} High`} />
                      )}
                      {report.findings.medium > 0 && (
                        <span className="w-2 h-2 bg-yellow-600 rounded-full" title={`${report.findings.medium} Medium`} />
                      )}
                      {report.findings.low > 0 && (
                        <span className="w-2 h-2 bg-green-600 rounded-full" title={`${report.findings.low} Low`} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                <User className="w-4 h-4" />
                <span>{report.auditor.name}</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                <Calendar className="w-4 h-4" />
                <span>Audit Date: {formatDate(report.auditDate)}</span>
              </div>
              {report.submittedDate && (
                <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                  <Clock className="w-4 h-4" />
                  <span>Submitted: {formatDate(report.submittedDate)}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1 mt-3">
              {report.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
                >
                  #{tag}
                </span>
              ))}
              {report.tags.length > 3 && (
                <span className="text-xs text-neutral-500 dark:text-neutral-500">
                  +{report.tags.length - 3} more
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <Card className="p-12 text-center">
          <FileText className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
            No audit reports found
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400">
            Try adjusting your search criteria or filters.
          </p>
        </Card>
      )}

      {/* Report Details Modal */}
      {showReportModal && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-700">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                {selectedReport.title}
              </h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Report Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                    Audit Information
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Framework:</span>
                      <span className="font-medium">{selectedReport.framework}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Type:</span>
                      <span className="font-medium">{selectedReport.auditType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedReport.status)}`}>
                        {selectedReport.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Severity:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(selectedReport.severity)}`}>
                        {selectedReport.severity}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                    Auditor Details
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Name:</span>
                      <span className="font-medium">{selectedReport.auditor.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Company:</span>
                      <span className="font-medium">{selectedReport.auditor.company}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Certification:</span>
                      <span className="font-medium">{selectedReport.auditor.certification}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Findings Summary */}
              {selectedReport.status === 'completed' && (
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                    Findings Summary
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="text-center p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                      <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{selectedReport.findings.total}</p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Total</p>
                    </div>
                    <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <p className="text-2xl font-bold text-red-600">{selectedReport.findings.critical}</p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Critical</p>
                    </div>
                    <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <p className="text-2xl font-bold text-orange-600">{selectedReport.findings.high}</p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">High</p>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">{selectedReport.findings.medium}</p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Medium</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{selectedReport.findings.low}</p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">Low</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Attachments */}
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Attachments ({selectedReport.attachments.length})
                </h4>
                <div className="space-y-2">
                  {selectedReport.attachments.map((attachment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getFileTypeIcon(attachment.type)}
                        <div>
                          <p className="font-medium text-neutral-900 dark:text-neutral-100">{attachment.name}</p>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">{attachment.size} • {attachment.type}</p>
                        </div>
                      </div>
                      <button className="btn-secondary btn-sm flex items-center gap-1">
                        <Download className="w-3 h-3" />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Departments */}
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Departments Involved
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedReport.departments.map((dept) => (
                    <span
                      key={dept}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
                    >
                      <Building className="w-3 h-3 mr-1" />
                      {dept}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Tags
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedReport.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t border-neutral-200 dark:border-neutral-700">
              <button
                onClick={() => setShowReportModal(false)}
                className="btn-secondary"
              >
                Close
              </button>
              <button className="btn-primary">
                Download Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditReports;