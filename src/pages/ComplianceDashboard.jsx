import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Eye,
  Download,
  Filter,
  Search,
  FileText,
  Calendar,
  User,
  Building
} from 'lucide-react';
import Card from '../components/Card';
import Table from '../components/Table';
import Chart from '../components/Chart';
import AuditTimeline from '../components/AuditTimeline';

const ComplianceDashboard = () => {
  const [timeRange, setTimeRange] = useState('30days');
  const [selectedFramework, setSelectedFramework] = useState('all');
  const [complianceData, setComplianceData] = useState({});
  const [auditHistory, setAuditHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data loading
    const mockData = {
      frameworks: {
        ndpc: {
          name: 'NDPC Guidelines',
          score: 92,
          status: 'compliant',
          lastAssessment: '2024-10-15',
          requirements: 45,
          completed: 41,
          issues: 2
        },
        nitda: {
          name: 'NITDA Framework',
          score: 88,
          status: 'compliant',
          lastAssessment: '2024-10-20',
          requirements: 38,
          completed: 35,
          issues: 1
        },
        iso27001: {
          name: 'ISO 27001',
          score: 85,
          status: 'compliant',
          lastAssessment: '2024-10-10',
          requirements: 114,
          completed: 97,
          issues: 3
        },
        gdpr: {
          name: 'GDPR',
          score: 94,
          status: 'compliant',
          lastAssessment: '2024-10-25',
          requirements: 28,
          completed: 26,
          issues: 0
        }
      },
      trends: [
        { date: '2024-09-01', ndpc: 88, nitda: 85, iso27001: 82, gdpr: 91 },
        { date: '2024-09-15', ndpc: 89, nitda: 86, iso27001: 83, gdpr: 92 },
        { date: '2024-10-01', ndpc: 90, nitda: 87, iso27001: 84, gdpr: 93 },
        { date: '2024-10-15', ndpc: 92, nitda: 88, iso27001: 85, gdpr: 94 }
      ],
      recentAudits: [
        {
          id: 'audit-001',
          type: 'internal',
          framework: 'NDPC Guidelines',
          date: '2024-10-15',
          auditor: 'Internal Compliance Team',
          status: 'completed',
          score: 92,
          findings: 2,
          recommendations: 3
        },
        {
          id: 'audit-002',
          type: 'external',
          framework: 'ISO 27001',
          date: '2024-10-10',
          auditor: 'CertCorp Auditing',
          status: 'completed',
          score: 85,
          findings: 3,
          recommendations: 5
        },
        {
          id: 'audit-003',
          type: 'regulatory',
          framework: 'NITDA Framework',
          date: '2024-10-05',
          auditor: 'NITDA Inspector',
          status: 'in-progress',
          score: null,
          findings: 1,
          recommendations: 2
        }
      ]
    };

    const mockAuditHistory = [
      {
        id: 1,
        date: '2024-10-25T10:00:00Z',
        action: 'Compliance Assessment Completed',
        framework: 'GDPR',
        user: 'System Automated',
        status: 'success',
        details: 'All 28 requirements verified as compliant'
      },
      {
        id: 2,
        date: '2024-10-20T14:30:00Z',
        action: 'Framework Update Applied',
        framework: 'NITDA Framework',
        user: 'John Doe',
        status: 'info',
        details: 'Updated to latest NITDA guidelines v2.1'
      },
      {
        id: 3,
        date: '2024-10-15T09:15:00Z',
        action: 'Non-compliance Issue Resolved',
        framework: 'NDPC Guidelines',
        user: 'Jane Smith',
        status: 'success',
        details: 'Data retention policy updated to meet requirements'
      },
      {
        id: 4,
        date: '2024-10-10T16:45:00Z',
        action: 'Security Incident Reported',
        framework: 'ISO 27001',
        user: 'Security Team',
        status: 'warning',
        details: 'Minor access control violation detected and contained'
      }
    ];

    setTimeout(() => {
      setComplianceData(mockData);
      setAuditHistory(mockAuditHistory);
      setLoading(false);
    }, 1000);
  }, [timeRange, selectedFramework]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'compliant':
        return 'text-green-600 dark:text-green-400';
      case 'partial':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'non-compliant':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-neutral-600 dark:text-neutral-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'compliant':
        return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
      case 'partial':
        return <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
      case 'non-compliant':
        return <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />;
      default:
        return <Shield className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />;
    }
  };

  const auditColumns = [
    {
      key: 'framework',
      label: 'Framework',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {row.type.charAt(0).toUpperCase() + row.type.slice(1)} Audit
          </div>
        </div>
      )
    },
    {
      key: 'date',
      label: 'Date',
      render: (value) => new Date(value).toLocaleDateString()
    },
    {
      key: 'auditor',
      label: 'Auditor',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            ID: {row.id}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <div className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-sm ${
          value === 'completed' 
            ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
            : value === 'in-progress'
            ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
            : 'bg-gray-100 dark:bg-gray-900/20 text-gray-700 dark:text-gray-400'
        }`}>
          {value === 'completed' && <CheckCircle className="w-3 h-3" />}
          {value === 'in-progress' && <Clock className="w-3 h-3" />}
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </div>
      )
    },
    {
      key: 'score',
      label: 'Score',
      render: (value) => (
        <div className="text-center">
          {value ? (
            <span className={`font-semibold ${
              value >= 90 ? 'text-green-600 dark:text-green-400' :
              value >= 80 ? 'text-yellow-600 dark:text-yellow-400' :
              'text-red-600 dark:text-red-400'
            }`}>
              {value}%
            </span>
          ) : (
            <span className="text-neutral-400">Pending</span>
          )}
        </div>
      )
    },
    {
      key: 'findings',
      label: 'Findings',
      render: (value, row) => (
        <div className="text-center">
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {row.recommendations} rec.
          </div>
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="View Report"
          >
            <Eye className="w-4 h-4" />
          </button>
          {row.status === 'completed' && (
            <button
              className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              title="Download Report"
            >
              <Download className="w-4 h-4" />
            </button>
          )}
        </div>
      )
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Compliance Dashboard
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Monitor compliance across all frameworks and regulations
          </p>
        </div>
        
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
          </select>
          
          <button className="btn-primary flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(complianceData.frameworks || {}).map(([key, framework]) => (
          <Card key={key} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {getStatusIcon(framework.status)}
                <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {framework.name}
                </h3>
              </div>
              <div className={`text-2xl font-bold ${getStatusColor(framework.status)}`}>
                {framework.score}%
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600 dark:text-neutral-400">Progress</span>
                <span className="text-neutral-900 dark:text-neutral-100">
                  {framework.completed}/{framework.requirements}
                </span>
              </div>
              <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(framework.completed / framework.requirements) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-neutral-500 dark:text-neutral-400">
                <span>Last assessed: {new Date(framework.lastAssessment).toLocaleDateString()}</span>
                {framework.issues > 0 && (
                  <span className="text-red-600 dark:text-red-400">
                    {framework.issues} issues
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Compliance Trends */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Compliance Trends
        </h3>
        <Chart
          type="line"
          data={complianceData.trends || []}
          xAxisKey="date"
          series={[
            { key: 'ndpc', name: 'NDPC', color: '#0033A0' },
            { key: 'nitda', name: 'NITDA', color: '#00B5E2' },
            { key: 'iso27001', name: 'ISO 27001', color: '#22C55E' },
            { key: 'gdpr', name: 'GDPR', color: '#F59E0B' }
          ]}
          height={300}
        />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Audits */}
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Recent Audits
            </h3>
            <button className="text-primary-600 dark:text-primary-400 hover:underline text-sm">
              View All
            </button>
          </div>
          
          <Table
            columns={auditColumns}
            data={complianceData.recentAudits || []}
            pagination={false}
            searchable={false}
          />
        </Card>

        {/* Audit Timeline */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Activity Timeline
          </h3>
          <AuditTimeline events={auditHistory} />
        </Card>
      </div>

      {/* Compliance Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Required Actions
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
            <div className="flex-1">
              <div className="font-medium text-red-900 dark:text-red-100">
                ISO 27001: Access Control Review Required
              </div>
              <div className="text-sm text-red-700 dark:text-red-300 mt-1">
                Quarterly access control review is overdue. Please review and update user access permissions.
              </div>
              <div className="text-xs text-red-600 dark:text-red-400 mt-2">
                Due: 2024-10-30 • Priority: High
              </div>
            </div>
            <button className="btn-secondary text-sm">
              Review Now
            </button>
          </div>

          <div className="flex items-start gap-4 p-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
            <div className="flex-1">
              <div className="font-medium text-yellow-900 dark:text-yellow-100">
                NDPC: Data Processing Agreement Update
              </div>
              <div className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                Update data processing agreements with third-party vendors to reflect new NDPC requirements.
              </div>
              <div className="text-xs text-yellow-600 dark:text-yellow-400 mt-2">
                Due: 2024-11-15 • Priority: Medium
              </div>
            </div>
            <button className="btn-secondary text-sm">
              Schedule
            </button>
          </div>

          <div className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-lg">
            <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div className="flex-1">
              <div className="font-medium text-blue-900 dark:text-blue-100">
                NITDA: Security Assessment Documentation
              </div>
              <div className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                Prepare documentation for upcoming NITDA security assessment scheduled for next month.
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                Due: 2024-11-30 • Priority: Low
              </div>
            </div>
            <button className="btn-secondary text-sm">
              Start
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ComplianceDashboard;