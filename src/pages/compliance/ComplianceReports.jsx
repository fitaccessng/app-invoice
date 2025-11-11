import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  FileText,
  Download,
  Calendar,
  Filter,
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  Send,
  Plus,
  Search,
  Clock,
  Building,
  Shield,
  FileCheck,
  Activity,
  Users,
  DollarSign,
  Globe
} from 'lucide-react';
import Card from '../../components/Card';

const ComplianceReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [dateRange, setDateRange] = useState('30');
  const [searchTerm, setSearchTerm] = useState('');
  const [showGenerateForm, setShowGenerateForm] = useState(false);

  useEffect(() => {
    loadReports();
  }, [dateRange]);

  const loadReports = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setReports(generateMockReports());
    } catch (error) {
      console.error('Failed to load reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockReports = () => {
    const reportTypes = [
      'Tax Compliance', 'Invoice Audit', 'GDPR Compliance', 
      'Financial Statement', 'VAT Report', 'Risk Assessment',
      'Security Audit', 'Data Protection', 'Regulatory Filing',
      'Internal Audit', 'External Audit', 'SOX Compliance'
    ];
    
    const statuses = ['completed', 'pending', 'in-progress', 'failed', 'scheduled'];
    const periods = ['Monthly', 'Quarterly', 'Annual', 'Ad-hoc'];
    const departments = ['Finance', 'IT', 'Legal', 'Operations', 'HR'];

    return Array.from({ length: 30 }, (_, i) => {
      const createdDate = new Date();
      createdDate.setDate(createdDate.getDate() - Math.floor(Math.random() * 90));
      
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const type = reportTypes[Math.floor(Math.random() * reportTypes.length)];
      
      // Calculate compliance score based on mock data
      const complianceScore = status === 'completed' ? 
        Math.floor(75 + Math.random() * 25) : null;
      
      const issuesFound = status === 'completed' ? 
        Math.floor(Math.random() * 15) : null;
      
      const criticalIssues = issuesFound ? 
        Math.floor(issuesFound * (Math.random() * 0.3)) : null;

      return {
        id: `RPT-${String(i + 1).padStart(5, '0')}`,
        title: `${type} - ${periods[Math.floor(Math.random() * periods.length)]}`,
        type: type,
        status: status,
        period: periods[Math.floor(Math.random() * periods.length)],
        department: departments[Math.floor(Math.random() * departments.length)],
        createdBy: ['John Doe', 'Jane Smith', 'Admin User', 'Compliance Officer'][Math.floor(Math.random() * 4)],
        createdAt: createdDate,
        completedAt: status === 'completed' ? new Date(createdDate.getTime() + Math.random() * 14 * 24 * 60 * 60 * 1000) : null,
        complianceScore: complianceScore,
        issuesFound: issuesFound,
        criticalIssues: criticalIssues,
        mediumIssues: issuesFound ? Math.floor(issuesFound * 0.4) : null,
        lowIssues: issuesFound ? issuesFound - (criticalIssues || 0) - Math.floor(issuesFound * 0.4) : null,
        fileSize: status === 'completed' ? `${(Math.random() * 5 + 0.5).toFixed(2)} MB` : null,
        pageCount: status === 'completed' ? Math.floor(Math.random() * 50 + 10) : null,
        regulations: ['GDPR', 'SOX', 'HIPAA', 'PCI-DSS', 'ISO 27001'][Math.floor(Math.random() * 5)],
        reviewer: status === 'completed' ? 'Compliance Team' : 'Pending',
        nextReview: new Date(createdDate.getTime() + 90 * 24 * 60 * 60 * 1000),
        description: `Comprehensive ${type.toLowerCase()} report covering all regulatory requirements and business processes.`,
        summary: status === 'completed' ? 
          'All major compliance requirements met. Minor recommendations for improvement identified.' : 
          'Report generation in progress...'
      };
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'failed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'scheduled':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getComplianceScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400';
    if (score >= 75) return 'text-blue-600 dark:text-blue-400';
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const filteredReports = reports.filter(report => {
    const matchesType = filterType === 'all' || report.type === filterType;
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchesSearch = report.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesStatus && matchesSearch;
  });

  const stats = {
    total: reports.length,
    completed: reports.filter(r => r.status === 'completed').length,
    pending: reports.filter(r => r.status === 'pending').length,
    avgScore: reports.filter(r => r.complianceScore).reduce((sum, r) => sum + r.complianceScore, 0) / 
              reports.filter(r => r.complianceScore).length || 0,
    criticalIssues: reports.reduce((sum, r) => sum + (r.criticalIssues || 0), 0)
  };

  const generateReport = async (reportData) => {
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newReport = {
      id: `RPT-${String(reports.length + 1).padStart(5, '0')}`,
      ...reportData,
      status: 'in-progress',
      createdAt: new Date(),
      createdBy: 'Current User'
    };
    
    setReports([newReport, ...reports]);
    setShowGenerateForm(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Compliance Reports
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Generate and manage compliance reports for regulatory requirements
          </p>
        </div>
        <button
          onClick={() => setShowGenerateForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Generate Report</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Reports</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{stats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Completed</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">{stats.completed}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Pending</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">{stats.pending}</p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Avg Score</p>
              <p className={`text-2xl font-bold mt-1 ${getComplianceScoreColor(stats.avgScore)}`}>
                {stats.avgScore.toFixed(0)}%
              </p>
            </div>
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Critical Issues</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">{stats.criticalIssues}</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
          >
            <option value="all">All Types</option>
            <option value="Tax Compliance">Tax Compliance</option>
            <option value="Invoice Audit">Invoice Audit</option>
            <option value="GDPR Compliance">GDPR Compliance</option>
            <option value="Financial Statement">Financial Statement</option>
            <option value="VAT Report">VAT Report</option>
            <option value="Risk Assessment">Risk Assessment</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="scheduled">Scheduled</option>
          </select>

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last Year</option>
          </select>

          <button
            onClick={() => {/* Export all reports */}}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors"
          >
            <Download className="w-5 h-5" />
            <span>Export All</span>
          </button>
        </div>
      </Card>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 gap-6">
        {filteredReports.map((report) => (
          <Card key={report.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    {report.title}
                  </h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                    {report.status.toUpperCase()}
                  </span>
                  {report.complianceScore && (
                    <span className={`text-sm font-semibold ${getComplianceScoreColor(report.complianceScore)}`}>
                      Score: {report.complianceScore}%
                    </span>
                  )}
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                  {report.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Created</p>
                      <p className="text-sm font-medium text-neutral-900 dark:text-white">
                        {report.createdAt.toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Building className="w-4 h-4 text-neutral-400" />
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Department</p>
                      <p className="text-sm font-medium text-neutral-900 dark:text-white">
                        {report.department}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-neutral-400" />
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Period</p>
                      <p className="text-sm font-medium text-neutral-900 dark:text-white">
                        {report.period}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-neutral-400" />
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Regulation</p>
                      <p className="text-sm font-medium text-neutral-900 dark:text-white">
                        {report.regulations}
                      </p>
                    </div>
                  </div>
                </div>

                {report.issuesFound !== null && (
                  <div className="flex items-center space-x-6 mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-sm text-neutral-900 dark:text-white">
                        Critical: {report.criticalIssues}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm text-neutral-900 dark:text-white">
                        Medium: {report.mediumIssues}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-neutral-900 dark:text-white">
                        Low: {report.lowIssues}
                      </span>
                    </div>
                  </div>
                )}

                {report.status === 'completed' && (
                  <div className="flex items-center space-x-4 text-sm text-neutral-500 dark:text-neutral-400">
                    <span>📄 {report.pageCount} pages</span>
                    <span>💾 {report.fileSize}</span>
                    <span>Reviewed by: {report.reviewer}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col space-y-2 ml-4">
                <button
                  onClick={() => setSelectedReport(report)}
                  className="p-2 bg-blue-100 dark:bg-blue-900/20 hover:bg-blue-200 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg transition-colors"
                  title="View Report"
                >
                  <Eye className="w-5 h-5" />
                </button>
                
                {report.status === 'completed' && (
                  <button
                    onClick={() => {/* Download report */}}
                    className="p-2 bg-green-100 dark:bg-green-900/20 hover:bg-green-200 dark:hover:bg-green-900/40 text-green-600 dark:text-green-400 rounded-lg transition-colors"
                    title="Download Report"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                )}
                
                <button
                  onClick={() => {/* Share report */}}
                  className="p-2 bg-purple-100 dark:bg-purple-900/20 hover:bg-purple-200 dark:hover:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-lg transition-colors"
                  title="Share Report"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {selectedReport.title}
                  </h2>
                  <p className="text-neutral-600 dark:text-neutral-400 mt-1">
                    Report ID: {selectedReport.id}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg"
                >
                  <XCircle className="w-6 h-6 text-neutral-500" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                      Status
                    </h3>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedReport.status)}`}>
                      {selectedReport.status.toUpperCase()}
                    </span>
                  </div>

                  {selectedReport.complianceScore && (
                    <div>
                      <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                        Compliance Score
                      </h3>
                      <p className={`text-3xl font-bold ${getComplianceScoreColor(selectedReport.complianceScore)}`}>
                        {selectedReport.complianceScore}%
                      </p>
                    </div>
                  )}

                  <div>
                    <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                      Report Type
                    </h3>
                    <p className="text-neutral-900 dark:text-white">{selectedReport.type}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                      Period
                    </h3>
                    <p className="text-neutral-900 dark:text-white">{selectedReport.period}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                      Created By
                    </h3>
                    <p className="text-neutral-900 dark:text-white">{selectedReport.createdBy}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                      Department
                    </h3>
                    <p className="text-neutral-900 dark:text-white">{selectedReport.department}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Summary
                  </h3>
                  <p className="text-neutral-900 dark:text-white">
                    {selectedReport.summary}
                  </p>
                </div>

                {selectedReport.issuesFound !== null && (
                  <div>
                    <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-4">
                      Issues Breakdown
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-red-50 dark:bg-red-900/10 rounded-lg">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Critical</p>
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                          {selectedReport.criticalIssues}
                        </p>
                      </div>
                      <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 rounded-lg">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Medium</p>
                        <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                          {selectedReport.mediumIssues}
                        </p>
                      </div>
                      <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-lg">
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">Low</p>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                          {selectedReport.lowIssues}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex space-x-4 pt-4">
                  <button className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors flex items-center justify-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Download PDF</span>
                  </button>
                  <button className="flex-1 px-4 py-2 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors flex items-center justify-center space-x-2">
                    <Send className="w-5 h-5" />
                    <span>Share Report</span>
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ComplianceReports;
