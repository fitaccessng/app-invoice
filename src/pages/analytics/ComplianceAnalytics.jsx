import React, { useState, useEffect } from 'react';
import { 
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar
} from 'recharts';
import { 
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  TrendingUp,
  Target,
  Award,
  FileText,
  Clock,
  Users,
  Settings,
  Download,
  RefreshCw,
  Eye,
  Calendar,
  Filter
} from 'lucide-react';
import Card from '../../components/Card';

const ComplianceAnalytics = () => {
  const [complianceData, setComplianceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFramework, setSelectedFramework] = useState('all');
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');

  useEffect(() => {
    loadComplianceData();
  }, [selectedFramework, selectedTimeframe]);

  const loadComplianceData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Mock compliance data
      const mockComplianceData = {
        overallScore: 91.2,
        frameworks: [
          {
            name: 'NDPA (Nigerian Data Protection Act)',
            score: 92,
            status: 'compliant',
            lastAudit: '2024-11-15',
            findings: 3,
            critical: 0,
            high: 1,
            medium: 2,
            low: 0,
            trend: 'improving'
          },
          {
            name: 'NITDA Framework',
            score: 88,
            status: 'compliant',
            lastAudit: '2024-11-10',
            findings: 5,
            critical: 0,
            high: 2,
            medium: 2,
            low: 1,
            trend: 'stable'
          },
          {
            name: 'ISO 27001',
            score: 85,
            status: 'compliant',
            lastAudit: '2024-11-05',
            findings: 7,
            critical: 0,
            high: 2,
            medium: 3,
            low: 2,
            trend: 'improving'
          },
          {
            name: 'PCI DSS',
            score: 94,
            status: 'compliant',
            lastAudit: '2024-11-12',
            findings: 2,
            critical: 0,
            high: 0,
            medium: 1,
            low: 1,
            trend: 'excellent'
          }
        ],
        riskAssessment: {
          overallRisk: 'low',
          categories: [
            { name: 'Data Protection', risk: 'low', score: 92 },
            { name: 'Access Control', risk: 'medium', score: 78 },
            { name: 'Incident Response', risk: 'low', score: 89 },
            { name: 'Audit Trail', risk: 'low', score: 95 },
            { name: 'Encryption', risk: 'low', score: 91 }
          ]
        },
        auditHistory: [
          { date: '2024-11-15', framework: 'NDPA', score: 92, status: 'passed' },
          { date: '2024-11-12', framework: 'PCI DSS', score: 94, status: 'passed' },
          { date: '2024-11-10', framework: 'NITDA', score: 88, status: 'passed' },
          { date: '2024-11-05', framework: 'ISO 27001', score: 85, status: 'passed' },
          { date: '2024-10-28', framework: 'NDPA', score: 89, status: 'passed' }
        ],
        complianceTrends: [
          { month: 'Jul', ndpa: 85, nitda: 82, iso27001: 78, pci: 91 },
          { month: 'Aug', ndpa: 87, nitda: 84, iso27001: 80, pci: 92 },
          { month: 'Sep', ndpa: 89, nitda: 86, iso27001: 82, pci: 93 },
          { month: 'Oct', ndpa: 90, nitda: 87, iso27001: 84, pci: 94 },
          { month: 'Nov', ndpa: 92, nitda: 88, iso27001: 85, pci: 94 }
        ],
        upcomingAudits: [
          { framework: 'ISO 27001', dueDate: '2024-12-15', type: 'External Audit' },
          { framework: 'NDPA', dueDate: '2024-12-20', type: 'Internal Review' },
          { framework: 'NITDA', dueDate: '2025-01-10', type: 'Compliance Check' }
        ]
      };
      
      setComplianceData(mockComplianceData);
    } catch (error) {
      console.error('Failed to load compliance analytics:', error);
      // Set fallback data
      setComplianceData({
        overallScore: 0,
        frameworks: [],
        riskAssessment: { overallRisk: 'unknown', categories: [] },
        auditHistory: [],
        complianceTrends: [],
        upcomingAudits: []
      });
    } finally {
      setLoading(false);
    }
  };

  const getComplianceColor = (score) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400';
    if (score >= 75) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getComplianceBgColor = (score) => {
    if (score >= 90) return 'bg-green-100 dark:bg-green-900/20';
    if (score >= 75) return 'bg-yellow-100 dark:bg-yellow-900/20';
    return 'bg-red-100 dark:bg-red-900/20';
  };

  const getStatusIcon = (score) => {
    if (score >= 90) return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (score >= 75) return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
    return <XCircle className="w-5 h-5 text-red-600" />;
  };

  const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading compliance analytics...</span>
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
            Compliance Framework Analytics
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            NDPA, NITDA, and ISO 27001 compliance readiness dashboard
          </p>
        </div>
        
        <div className="flex gap-3">
          <select
            className="input-primary"
            value={selectedFramework}
            onChange={(e) => setSelectedFramework(e.target.value)}
          >
            <option value="all">All Frameworks</option>
            <option value="ndpa">NDPA Only</option>
            <option value="nitda">NITDA Only</option>
            <option value="iso27001">ISO 27001 Only</option>
          </select>
          
          <select
            className="input-primary"
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
          
          <button 
            onClick={loadComplianceData}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Overall Compliance Score */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Overall Compliance Score
          </h3>
          <div className="text-3xl font-bold text-green-600">
            {complianceData.overview.overallScore}%
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(complianceData.frameworks).map(([framework, data]) => (
            <div key={framework} className={`p-6 rounded-lg ${getComplianceBgColor(data.score)}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {getStatusIcon(data.score)}
                  <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 uppercase">
                    {framework}
                  </h4>
                </div>
                <div className={`text-2xl font-bold ${getComplianceColor(data.score)}`}>
                  {data.score}%
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">Compliant Items:</span>
                  <span className="font-medium">{data.compliantItems}/{data.totalItems}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">Critical Gaps:</span>
                  <span className={`font-medium ${data.criticalGaps > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {data.criticalGaps}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">Improvement:</span>
                  <span className="font-medium text-green-600">+{data.improvementTrend}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600 dark:text-neutral-400">Last Assessment:</span>
                  <span className="font-medium">{new Date(data.lastAssessment).toLocaleDateString()}</span>
                </div>
              </div>
              
              <div className="mt-4 bg-neutral-200 dark:bg-neutral-700 rounded-full h-3">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    data.score >= 90 ? 'bg-green-500' : 
                    data.score >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${data.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Framework Comparison Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Framework Compliance Comparison
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={Object.entries(complianceData.frameworks).map(([name, data]) => ({
                name: name.toUpperCase(),
                score: data.score,
                compliant: data.compliantItems,
                total: data.totalItems,
                gaps: data.criticalGaps
              }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'score' ? `${value}%` : value,
                    name === 'score' ? 'Compliance Score' : 
                    name === 'compliant' ? 'Compliant Items' :
                    name === 'gaps' ? 'Critical Gaps' : name
                  ]}
                />
                <Bar dataKey="score" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={Object.entries(complianceData.frameworks).map(([name, data], index) => ({
                    name: name.toUpperCase(),
                    value: data.score,
                    color: COLORS[index % COLORS.length]
                  }))}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {Object.entries(complianceData.frameworks).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Compliance Score']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>

      {/* Risk Assessment Dashboard */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Risk Assessment Overview
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <XCircle className="w-5 h-5 text-red-600" />
              <span className="font-medium text-red-900 dark:text-red-100">High Risk</span>
            </div>
            <div className="text-2xl font-bold text-red-600">
              {complianceData.riskAssessment.highRisk}
            </div>
            <div className="text-sm text-red-700 dark:text-red-300">
              Requires immediate attention
            </div>
          </div>
          
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <span className="font-medium text-yellow-900 dark:text-yellow-100">Medium Risk</span>
            </div>
            <div className="text-2xl font-bold text-yellow-600">
              {complianceData.riskAssessment.mediumRisk}
            </div>
            <div className="text-sm text-yellow-700 dark:text-yellow-300">
              Monitor and plan remediation
            </div>
          </div>
          
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900 dark:text-blue-100">Low Risk</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {complianceData.riskAssessment.lowRisk}
            </div>
            <div className="text-sm text-blue-700 dark:text-blue-300">
              Maintain current controls
            </div>
          </div>
          
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900 dark:text-green-100">Mitigated</span>
            </div>
            <div className="text-2xl font-bold text-green-600">
              {complianceData.riskAssessment.mitigatedRisks}
            </div>
            <div className="text-sm text-green-700 dark:text-green-300">
              Successfully addressed
            </div>
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={[
                  { name: 'High Risk', value: complianceData.riskAssessment.highRisk, color: '#EF4444' },
                  { name: 'Medium Risk', value: complianceData.riskAssessment.mediumRisk, color: '#F59E0B' },
                  { name: 'Low Risk', value: complianceData.riskAssessment.lowRisk, color: '#3B82F6' },
                  { name: 'Mitigated', value: complianceData.riskAssessment.mitigatedRisks, color: '#10B981' }
                ]}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
              >
                {[
                  { name: 'High Risk', value: complianceData.riskAssessment.highRisk, color: '#EF4444' },
                  { name: 'Medium Risk', value: complianceData.riskAssessment.mediumRisk, color: '#F59E0B' },
                  { name: 'Low Risk', value: complianceData.riskAssessment.lowRisk, color: '#3B82F6' },
                  { name: 'Mitigated', value: complianceData.riskAssessment.mitigatedRisks, color: '#10B981' }
                ].map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Audit Trail Summary */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Audit Trail Summary
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-neutral-900 dark:text-neutral-100">Total Events</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {complianceData.auditTrail.totalEvents.toLocaleString()}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              All logged activities
            </div>
          </div>
          
          <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span className="font-medium text-neutral-900 dark:text-neutral-100">Critical Events</span>
            </div>
            <div className="text-2xl font-bold text-red-600">
              {complianceData.auditTrail.criticalEvents}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              High-priority incidents
            </div>
          </div>
          
          <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <XCircle className="w-5 h-5 text-orange-600" />
              <span className="font-medium text-neutral-900 dark:text-neutral-100">Violations</span>
            </div>
            <div className="text-2xl font-bold text-orange-600">
              {complianceData.auditTrail.complianceViolations}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Policy breaches
            </div>
          </div>
          
          <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-neutral-900 dark:text-neutral-100">Failed Logins</span>
            </div>
            <div className="text-2xl font-bold text-purple-600">
              {complianceData.auditTrail.failedLogins}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Security attempts
            </div>
          </div>
          
          <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <Eye className="w-5 h-5 text-green-600" />
              <span className="font-medium text-neutral-900 dark:text-neutral-100">Data Access</span>
            </div>
            <div className="text-2xl font-bold text-green-600">
              {complianceData.auditTrail.dataAccess.toLocaleString()}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Authorized access events
            </div>
          </div>
          
          <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <Settings className="w-5 h-5 text-indigo-600" />
              <span className="font-medium text-neutral-900 dark:text-neutral-100">Config Changes</span>
            </div>
            <div className="text-2xl font-bold text-indigo-600">
              {complianceData.auditTrail.configChanges}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              System modifications
            </div>
          </div>
        </div>
      </Card>

      {/* Compliance Scorecard */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Detailed Compliance Scorecard
        </h3>
        
        <div className="space-y-4">
          {[
            { name: 'Data Protection', score: complianceData.overview.dataProtectionScore, icon: Shield },
            { name: 'Security Posture', score: complianceData.overview.securityPosture, icon: Award },
            { name: 'NDPA Compliance', score: complianceData.overview.ndpaCompliance, icon: FileText },
            { name: 'NITDA Compliance', score: complianceData.overview.nitdaCompliance, icon: Target },
            { name: 'ISO 27001 Readiness', score: complianceData.overview.iso27001Readiness, icon: CheckCircle }
          ].map((item) => (
            <div key={item.name} className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {item.name}
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-32 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      item.score >= 90 ? 'bg-green-500' : 
                      item.score >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
                <div className={`text-lg font-bold min-w-[3rem] text-right ${getComplianceColor(item.score)}`}>
                  {item.score}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ComplianceAnalytics;