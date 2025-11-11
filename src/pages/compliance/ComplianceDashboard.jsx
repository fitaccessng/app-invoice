import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Download,
  Calendar,
  Bell,
  TrendingUp,
  BarChart3,
  Users,
  Building,
  Lock,
  Key,
  Globe,
  Zap,
  Target,
  Activity
} from 'lucide-react';
import Card from '../../components/Card';

const ComplianceDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [complianceData, setComplianceData] = useState(null);
  const [selectedTimeframe, setSelectedTimeframe] = useState('30days');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadComplianceData();
  }, [selectedTimeframe]);

  const loadComplianceData = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setComplianceData(generateMockComplianceData());
    } catch (error) {
      console.error('Failed to load compliance data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockComplianceData = () => {
    return {
      overallScore: 94.2,
      ndpaCompliance: {
        score: 96.5,
        status: 'compliant',
        lastAudit: '2024-01-15',
        nextAudit: '2024-07-15',
        requirements: {
          dataProtection: { status: 'compliant', score: 98 },
          consent: { status: 'compliant', score: 94 },
          dataRetention: { status: 'warning', score: 87 },
          breach: { status: 'compliant', score: 100 },
          rights: { status: 'compliant', score: 92 },
        }
      },
      iso27001: {
        score: 91.8,
        status: 'compliant',
        lastAudit: '2024-02-20',
        nextAudit: '2024-08-20',
        domains: {
          organization: { status: 'compliant', score: 95 },
          humanResources: { status: 'compliant', score: 88 },
          assetManagement: { status: 'warning', score: 85 },
          accessControl: { status: 'compliant', score: 97 },
          cryptography: { status: 'compliant', score: 93 },
          physicalSecurity: { status: 'compliant', score: 90 },
          operations: { status: 'compliant', score: 89 },
          communications: { status: 'compliant', score: 94 },
          development: { status: 'warning', score: 84 },
          supplier: { status: 'compliant', score: 91 },
          incidents: { status: 'compliant', score: 96 },
          continuity: { status: 'compliant', score: 87 },
          compliance: { status: 'compliant', score: 98 },
        }
      },
      nitdaCompliance: {
        score: 93.1,
        status: 'compliant',
        lastReview: '2024-01-10',
        nextReview: '2024-04-10',
        frameworks: {
          cybersecurity: { status: 'compliant', score: 95 },
          dataGovernance: { status: 'compliant', score: 91 },
          digitalRights: { status: 'compliant', score: 94 },
          ecommerce: { status: 'warning', score: 89 },
        }
      },
      recentAudits: [
        {
          id: 'AUD-001',
          type: 'NDPA Compliance',
          auditor: 'PwC Nigeria',
          date: '2024-01-15',
          status: 'passed',
          score: 96.5,
          findings: 3,
          recommendations: 5
        },
        {
          id: 'AUD-002',
          type: 'ISO 27001',
          auditor: 'KPMG Nigeria',
          date: '2024-02-20',
          status: 'passed',
          score: 91.8,
          findings: 7,
          recommendations: 12
        },
        {
          id: 'AUD-003',
          type: 'NITDA Framework',
          auditor: 'Deloitte Nigeria',
          date: '2024-01-10',
          status: 'passed',
          score: 93.1,
          findings: 4,
          recommendations: 8
        },
      ],
      compliance_trends: Array.from({ length: 12 }, (_, i) => {
        const month = new Date(2024, i, 1);
        return {
          month: month.toLocaleDateString('en-NG', { month: 'short' }),
          ndpa: 90 + Math.random() * 10,
          iso27001: 85 + Math.random() * 15,
          nitda: 88 + Math.random() * 12,
          overall: 88 + Math.random() * 10,
        };
      }),
      upcomingDeadlines: [
        {
          id: 1,
          type: 'NDPA Data Audit',
          date: '2024-07-15',
          priority: 'high',
          daysLeft: 45,
          description: 'Annual data protection compliance audit'
        },
        {
          id: 2,
          type: 'ISO 27001 Surveillance',
          date: '2024-08-20',
          priority: 'medium',
          daysLeft: 81,
          description: 'Quarterly surveillance audit'
        },
        {
          id: 3,
          type: 'NITDA Framework Review',
          date: '2024-04-10',
          priority: 'high',
          daysLeft: 15,
          description: 'Quarterly compliance framework review'
        },
        {
          id: 4,
          type: 'DPO Annual Report',
          date: '2024-05-30',
          priority: 'medium',
          daysLeft: 65,
          description: 'Submit annual data protection report'
        },
      ],
      riskRegister: [
        {
          id: 'RISK-001',
          category: 'Data Privacy',
          description: 'Insufficient data retention policies',
          impact: 'medium',
          likelihood: 'low',
          riskScore: 4.2,
          mitigationStatus: 'in-progress',
          owner: 'DPO Team'
        },
        {
          id: 'RISK-002',
          category: 'Security',
          description: 'Outdated encryption protocols',
          impact: 'high',
          likelihood: 'low',
          riskScore: 6.1,
          mitigationStatus: 'planned',
          owner: 'IT Security'
        },
        {
          id: 'RISK-003',
          category: 'Compliance',
          description: 'Manual compliance monitoring',
          impact: 'medium',
          likelihood: 'medium',
          riskScore: 5.5,
          mitigationStatus: 'completed',
          owner: 'Compliance Team'
        },
      ],
      licenseManagement: {
        active: 23,
        expiring: 3,
        expired: 1,
        total: 27,
        renewalsPending: 5,
        costThisYear: 890000,
        costNextYear: 1250000,
      },
      incidentSummary: {
        total: 8,
        open: 2,
        resolved: 6,
        critical: 0,
        high: 1,
        medium: 3,
        low: 4,
      }
    };
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'compliant':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'non-compliant':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'passed':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'failed':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-neutral-600 bg-neutral-100 dark:bg-neutral-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'low':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      default:
        return 'text-neutral-600 bg-neutral-100 dark:bg-neutral-800';
    }
  };

  const getRiskColor = (score) => {
    if (score >= 7) return 'text-red-600 bg-red-100 dark:bg-red-900/20';
    if (score >= 5) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
    return 'text-green-600 bg-green-100 dark:bg-green-900/20';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading compliance data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Compliance Dashboard
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            NITDA & NDPC Compliance Monitoring and Management
          </p>
        </div>
        
        <div className="flex gap-3">
          <select
            className="input-primary"
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Last Year</option>
          </select>
          
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Overall Compliance Score */}
      <Card className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border-blue-200 dark:border-blue-800">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Overall Compliance Score
            </h2>
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                {complianceData.overallScore}%
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-medium">+2.3% from last month</span>
              </div>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
              Excellent compliance performance across all frameworks
            </p>
          </div>
          
          <div className="w-32 h-32 relative">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                className="text-neutral-200 dark:text-neutral-700"
              />
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${(complianceData.overallScore / 100) * 283} 283`}
                className="text-blue-600 dark:text-blue-400"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {complianceData.recentAudits.filter(a => a.status === 'passed').length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Audits Passed
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {complianceData.upcomingDeadlines.filter(d => d.daysLeft <= 30).length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Upcoming Deadlines
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {complianceData.riskRegister.filter(r => r.riskScore >= 6).length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                High Risk Items
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {complianceData.licenseManagement.active}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Active Licenses
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Framework Compliance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* NDPA Compliance */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                NDPA Compliance
              </h3>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(complianceData.ndpaCompliance.status)}`}>
                {complianceData.ndpaCompliance.status.toUpperCase()}
              </span>
            </div>
          </div>
          
          <div className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            {complianceData.ndpaCompliance.score}%
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Last Audit: {new Date(complianceData.ndpaCompliance.lastAudit).toLocaleDateString('en-NG')}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Next Audit: {new Date(complianceData.ndpaCompliance.nextAudit).toLocaleDateString('en-NG')}
            </div>
          </div>
          
          <div className="space-y-2">
            {Object.entries(complianceData.ndpaCompliance.requirements).map(([key, req]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-neutral-600 dark:text-neutral-400 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{req.score}%</span>
                  <div className={`w-2 h-2 rounded-full ${req.status === 'compliant' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* ISO 27001 Compliance */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                ISO 27001
              </h3>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(complianceData.iso27001.status)}`}>
                {complianceData.iso27001.status.toUpperCase()}
              </span>
            </div>
          </div>
          
          <div className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            {complianceData.iso27001.score}%
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Last Audit: {new Date(complianceData.iso27001.lastAudit).toLocaleDateString('en-NG')}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Next Audit: {new Date(complianceData.iso27001.nextAudit).toLocaleDateString('en-NG')}
            </div>
          </div>
          
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {Object.entries(complianceData.iso27001.domains).slice(0, 6).map(([key, domain]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-xs text-neutral-600 dark:text-neutral-400 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-medium">{domain.score}%</span>
                  <div className={`w-1.5 h-1.5 rounded-full ${domain.status === 'compliant' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="text-xs text-primary-600 hover:text-primary-700 mt-2">
            View All Domains →
          </button>
        </Card>

        {/* NITDA Compliance */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                NITDA Framework
              </h3>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(complianceData.nitdaCompliance.status)}`}>
                {complianceData.nitdaCompliance.status.toUpperCase()}
              </span>
            </div>
          </div>
          
          <div className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            {complianceData.nitdaCompliance.score}%
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Last Review: {new Date(complianceData.nitdaCompliance.lastReview).toLocaleDateString('en-NG')}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Next Review: {new Date(complianceData.nitdaCompliance.nextReview).toLocaleDateString('en-NG')}
            </div>
          </div>
          
          <div className="space-y-2">
            {Object.entries(complianceData.nitdaCompliance.frameworks).map(([key, framework]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-neutral-600 dark:text-neutral-400 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{framework.score}%</span>
                  <div className={`w-2 h-2 rounded-full ${framework.status === 'compliant' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Upcoming Deadlines & Risk Register */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Deadlines */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Upcoming Deadlines
            </h3>
            <button className="text-sm text-primary-600 hover:text-primary-700">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {complianceData.upcomingDeadlines.slice(0, 4).map((deadline) => (
              <div key={deadline.id} className="flex items-start gap-3 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        {deadline.type}
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                        {deadline.description}
                      </p>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
                        Due: {new Date(deadline.date).toLocaleDateString('en-NG')}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(deadline.priority)}`}>
                        {deadline.priority.toUpperCase()}
                      </span>
                      <span className="text-xs text-neutral-600 dark:text-neutral-400">
                        {deadline.daysLeft} days
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Risk Register */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Risk Register
            </h3>
            <button className="text-sm text-primary-600 hover:text-primary-700">
              Manage Risks
            </button>
          </div>
          
          <div className="space-y-4">
            {complianceData.riskRegister.map((risk) => (
              <div key={risk.id} className="flex items-start gap-3 p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                <div className="w-8 h-8 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        {risk.description}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-neutral-600 dark:text-neutral-400">
                          {risk.category}
                        </span>
                        <span className="text-xs text-neutral-400">•</span>
                        <span className="text-xs text-neutral-600 dark:text-neutral-400">
                          Owner: {risk.owner}
                        </span>
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                        Status: <span className="capitalize">{risk.mitigationStatus.replace('-', ' ')}</span>
                      </div>
                    </div>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(risk.riskScore)}`}>
                      {risk.riskScore.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Audits */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Recent Audits
          </h3>
          <button className="btn-secondary flex items-center gap-2">
            <Eye className="w-4 h-4" />
            View All Audits
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Audit ID
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Auditor
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Findings
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-neutral-900 divide-y divide-neutral-200 dark:divide-neutral-700">
              {complianceData.recentAudits.map((audit) => (
                <tr key={audit.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50">
                  <td className="px-4 py-4 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {audit.id}
                  </td>
                  <td className="px-4 py-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {audit.type}
                  </td>
                  <td className="px-4 py-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {audit.auditor}
                  </td>
                  <td className="px-4 py-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {new Date(audit.date).toLocaleDateString('en-NG')}
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {audit.score}%
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(audit.status)}`}>
                      {audit.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {audit.findings} findings, {audit.recommendations} recommendations
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors">
                        <Eye className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors">
                        <Download className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default ComplianceDashboard;