import React, { useState, useEffect } from 'react';
import { 
  Upload, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Download,
  Eye,
  Plus,
  Search,
  Filter,
  Calendar,
  User,
  Building,
  Shield,
  XCircle,
  Activity,
  RefreshCw
} from 'lucide-react';
import Card from '../../components/Card';

const VAPTReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    loadVAPTReports();
  }, []);

  const loadVAPTReports = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 900));
      
      // Use mock data for frontend-only functionality
      setReports(generateMockVAPTReports());
    } catch (error) {
      console.error('Failed to load VAPT reports:', error);
      // Fallback to mock data
      setReports(generateMockVAPTReports());
    } finally {
      setLoading(false);
    }
  };

  const generateMockVAPTReports = () => {
    const testTypes = [
      'Penetration Testing', 'Vulnerability Assessment', 'Web Application Security Test',
      'Network Security Assessment', 'Mobile App Security Test', 'API Security Test',
      'Infrastructure Security Review', 'Social Engineering Test'
    ];
    
    const vendors = [
      'CyberSec Nigeria Ltd', 'InfoSec Partners', 'SecureAudit Inc',
      'PenTest Solutions', 'VulnScan Corp', 'TechSecure Ltd'
    ];
    
    const statuses = ['draft', 'pending_review', 'approved', 'rejected', 'archived'];
    const severityLevels = ['critical', 'high', 'medium', 'low', 'informational'];

    return Array.from({ length: 15 }, (_, i) => {
      const testDate = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000);
      const uploadDate = new Date(testDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000);
      
      return {
        id: `VAPT-${String(i + 1).padStart(4, '0')}`,
        title: `${testTypes[Math.floor(Math.random() * testTypes.length)]} Report`,
        testType: testTypes[Math.floor(Math.random() * testTypes.length)],
        vendor: vendors[Math.floor(Math.random() * vendors.length)],
        testDate: testDate,
        uploadDate: uploadDate,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        uploadedBy: `Security Team ${Math.floor(Math.random() * 3) + 1}`,
        reviewedBy: Math.random() > 0.5 ? `CISO Office` : null,
        scope: [
          'Web Applications',
          'Mobile Applications',
          'Network Infrastructure',
          'API Endpoints',
          'Database Systems'
        ].slice(0, Math.floor(Math.random() * 3) + 2),
        findings: {
          critical: Math.floor(Math.random() * 3),
          high: Math.floor(Math.random() * 8),
          medium: Math.floor(Math.random() * 15),
          low: Math.floor(Math.random() * 20),
          informational: Math.floor(Math.random() * 10)
        },
        totalFindings: 0, // Will be calculated
        riskScore: Math.floor(Math.random() * 40) + 60, // 60-100
        complianceFrameworks: [
          'ISO 27001', 'NIST', 'OWASP', 'PCI DSS'
        ].slice(0, Math.floor(Math.random() * 2) + 1),
        remediationStatus: {
          total: 0, // Will be calculated
          resolved: 0,
          inProgress: 0,
          pending: 0
        },
        nextTestDue: new Date(testDate.getTime() + 365 * 24 * 60 * 60 * 1000),
        reportFile: {
          name: `VAPT_Report_${String(i + 1).padStart(4, '0')}.pdf`,
          size: Math.floor(Math.random() * 10) + 2, // 2-12 MB
          format: 'PDF'
        },
        executiveSummary: 'Comprehensive security assessment conducted with focus on identifying vulnerabilities and security gaps. Multiple findings identified with recommended remediation steps.',
        methodology: [
          'Information Gathering',
          'Vulnerability Scanning',
          'Manual Testing',
          'Exploitation Attempts',
          'Post-Exploitation',
          'Reporting'
        ],
        toolsUsed: [
          'Nessus', 'Burp Suite', 'OWASP ZAP', 'Metasploit', 'Nmap', 'Wireshark'
        ].slice(0, Math.floor(Math.random() * 3) + 2),
        certifications: [
          'ISO 27001 Certified', 'CREST Approved', 'CISSP Certified'
        ].slice(0, Math.floor(Math.random() * 2) + 1)
      };
    }).map(report => {
      // Calculate total findings
      report.totalFindings = Object.values(report.findings).reduce((sum, count) => sum + count, 0);
      
      // Calculate remediation status
      report.remediationStatus.total = report.totalFindings;
      report.remediationStatus.resolved = Math.floor(report.totalFindings * 0.4);
      report.remediationStatus.inProgress = Math.floor(report.totalFindings * 0.3);
      report.remediationStatus.pending = report.totalFindings - report.remediationStatus.resolved - report.remediationStatus.inProgress;
      
      return report;
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'pending_review':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'draft':
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
      case 'archived':
        return 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const getRiskScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400';
    if (score >= 80) return 'text-yellow-600 dark:text-yellow-400';
    if (score >= 70) return 'text-orange-600 dark:text-orange-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'medium':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'low':
        return <Shield className="w-4 h-4 text-blue-500" />;
      case 'informational':
        return <Shield className="w-4 h-4 text-green-500" />;
      default:
        return <Shield className="w-4 h-4 text-neutral-500" />;
    }
  };

  const filteredReports = reports
    .filter(report => {
      if (filterStatus !== 'all' && report.status !== filterStatus) return false;
      if (searchTerm && !report.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !report.vendor.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !report.testType.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.testDate) - new Date(a.testDate);
        case 'risk':
          return a.riskScore - b.riskScore;
        case 'findings':
          return b.totalFindings - a.totalFindings;
        case 'vendor':
          return a.vendor.localeCompare(b.vendor);
        default:
          return 0;
      }
    });

  const getOverallStats = () => {
    const total = reports.length;
    const approved = reports.filter(r => r.status === 'approved').length;
    const pending = reports.filter(r => r.status === 'pending_review').length;
    const criticalFindings = reports.reduce((sum, r) => sum + r.findings.critical, 0);
    const averageRiskScore = reports.reduce((sum, r) => sum + r.riskScore, 0) / total;
    
    return { total, approved, pending, criticalFindings, averageRiskScore };
  };

  const stats = getOverallStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading VAPT reports...</span>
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
            VAPT Reports
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Vulnerability Assessment and Penetration Testing reports management
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={loadVAPTReports}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Upload Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                {stats.total}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Total Reports
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                {stats.approved}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Approved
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
              <div className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                {stats.pending}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Pending Review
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
              <div className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                {stats.criticalFindings}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Critical Findings
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className={`text-xl font-bold ${getRiskScoreColor(stats.averageRiskScore)}`}>
                {stats.averageRiskScore.toFixed(1)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Avg Risk Score
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search reports by title, vendor, or test type..."
                className="input-primary pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <select
              className="input-primary"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="pending_review">Pending Review</option>
              <option value="draft">Draft</option>
              <option value="rejected">Rejected</option>
              <option value="archived">Archived</option>
            </select>
            
            <select
              className="input-primary"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date">Sort by Date</option>
              <option value="risk">Sort by Risk Score</option>
              <option value="findings">Sort by Findings</option>
              <option value="vendor">Sort by Vendor</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Reports List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredReports.map((report) => (
          <Card key={report.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Main Report Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                      {report.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                      <span className="flex items-center gap-1">
                        <Building className="w-4 h-4" />
                        {report.vendor}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(report.testDate).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {report.uploadedBy}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(report.status)}`}>
                      {report.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>

                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  {report.executiveSummary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {/* Test Scope */}
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Test Scope
                    </h4>
                    <div className="space-y-1">
                      {report.scope.slice(0, 3).map((scope, index) => (
                        <div key={index} className="text-sm text-neutral-600 dark:text-neutral-400">
                          • {scope}
                        </div>
                      ))}
                      {report.scope.length > 3 && (
                        <div className="text-sm text-neutral-500 dark:text-neutral-500">
                          +{report.scope.length - 3} more
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Findings Summary */}
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Findings
                    </h4>
                    <div className="space-y-1">
                      {Object.entries(report.findings)
                        .filter(([_, count]) => count > 0)
                        .slice(0, 3)
                        .map(([severity, count]) => (
                        <div key={severity} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1">
                            {getSeverityIcon(severity)}
                            <span className="text-neutral-600 dark:text-neutral-400 capitalize">
                              {severity}
                            </span>
                          </div>
                          <span className="font-medium text-neutral-900 dark:text-neutral-100">
                            {count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Risk & Compliance */}
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Risk Assessment
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Risk Score</span>
                        <span className={`font-bold ${getRiskScoreColor(report.riskScore)}`}>
                          {report.riskScore}/100
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Total Findings</span>
                        <span className="font-medium text-neutral-900 dark:text-neutral-100">
                          {report.totalFindings}
                        </span>
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        Frameworks: {report.complianceFrameworks.join(', ')}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Remediation Progress */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                      Remediation Progress
                    </h4>
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      {Math.round((report.remediationStatus.resolved / report.remediationStatus.total) * 100)}% Complete
                    </span>
                  </div>
                  <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2 mb-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full"
                      style={{ 
                        width: `${(report.remediationStatus.resolved / report.remediationStatus.total) * 100}%` 
                      }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-neutral-500 dark:text-neutral-400">
                    <span>{report.remediationStatus.resolved} Resolved</span>
                    <span>{report.remediationStatus.inProgress} In Progress</span>
                    <span>{report.remediationStatus.pending} Pending</span>
                  </div>
                </div>
              </div>

              {/* Actions Panel */}
              <div className="flex flex-col gap-3 lg:w-48">
                <button
                  onClick={() => setSelectedReport(report)}
                  className="btn-primary flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
                
                <button className="btn-secondary flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </button>
                
                {report.status === 'pending_review' && (
                  <button className="btn-secondary flex items-center justify-center gap-2 text-green-600 hover:text-green-700">
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </button>
                )}
                
                <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
                  <div>File: {report.reportFile.name}</div>
                  <div>Size: {report.reportFile.size} MB</div>
                  <div>Next Test: {new Date(report.nextTestDue).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <Card className="p-12 text-center">
          <FileText className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
            No VAPT Reports Found
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-4">
            {searchTerm || filterStatus !== 'all' 
              ? 'No reports match your current filters. Try adjusting your search criteria.'
              : 'Upload your first VAPT report to get started with security assessment tracking.'
            }
          </p>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="btn-primary"
          >
            Upload First Report
          </button>
        </Card>
      )}
    </div>
  );
};

export default VAPTReports;