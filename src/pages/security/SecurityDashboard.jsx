import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Shield, 
  Plus,
  Search,
  Filter,
  Clock,
  User,
  FileText,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  Zap,
  Bell,
  TrendingUp,
  BarChart3,
  Activity,
  Download,
  RefreshCw
} from 'lucide-react';
import Card from '../../components/Card';

const SecurityDashboard = () => {
  const [incidents, setIncidents] = useState([]);
  const [securityMetrics, setSecurityMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showNewIncidentModal, setShowNewIncidentModal] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);

  useEffect(() => {
    loadSecurityData();
    
    // Set up real-time updates for security alerts
    const interval = setInterval(loadSecurityData, 30000); // Refresh every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  const loadSecurityData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Use mock data for frontend-only functionality
      setSecurityMetrics(generateMockSecurityMetrics());
      setIncidents(generateMockIncidents());
    } catch (error) {
      console.error('Failed to load security data:', error);
      // Fallback to mock data
      setSecurityMetrics(generateMockSecurityMetrics());
      setIncidents(generateMockIncidents());
    } finally {
      setLoading(false);
    }
  };

  const generateMockSecurityMetrics = () => {
    return {
      overview: {
        totalIncidents: 23,
        openIncidents: 4,
        criticalIncidents: 1,
        resolvedThisMonth: 19,
        averageResolutionTime: 4.2, // hours
        lastSecurityAudit: '2024-10-15',
        complianceScore: 94.8,
      },
      riskProfile: {
        high: 2,
        medium: 8,
        low: 13,
        total: 23
      },
      vulnScans: {
        lastScan: '2024-11-05',
        vulnerabilities: {
          critical: 0,
          high: 2,
          medium: 5,
          low: 12,
          info: 8
        },
        scanFrequency: 'weekly',
        nextScan: '2024-11-12'
      },
      encryptionStatus: {
        dataAtRest: 'AES-256',
        dataInTransit: 'TLS 1.3',
        keyRotation: 'Every 90 days',
        lastKeyRotation: '2024-09-15',
        nextKeyRotation: '2024-12-15'
      },
      alerts: [
        {
          id: 'ALT-001',
          type: 'Failed Login Attempt',
          severity: 'medium',
          timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
          description: 'Multiple failed login attempts from IP 192.168.1.45',
          status: 'investigating'
        },
        {
          id: 'ALT-002',
          type: 'Unusual API Activity',
          severity: 'low',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
          description: 'Higher than normal API calls from client APP-12345',
          status: 'monitoring'
        },
        {
          id: 'ALT-003',
          type: 'Compliance Check',
          severity: 'info',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
          description: 'Daily NDPA compliance check completed successfully',
          status: 'resolved'
        }
      ],
      trends: Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i));
        return {
          date: date.toISOString().split('T')[0],
          incidents: Math.floor(Math.random() * 5),
          threats: Math.floor(Math.random() * 3),
          vulnerabilities: Math.floor(Math.random() * 2)
        };
      })
    };
  };

  const generateMockIncidents = () => {
    const types = [
      'Data Breach', 'Unauthorized Access', 'Phishing Attempt', 'Malware Detection',
      'DDoS Attack', 'Insider Threat', 'Compliance Violation', 'System Intrusion'
    ];
    
    const severities = ['critical', 'high', 'medium', 'low'];
    const statuses = ['open', 'investigating', 'resolved', 'closed'];
    
    return Array.from({ length: 25 }, (_, i) => ({
      id: `INC-${String(i + 1).padStart(4, '0')}`,
      title: `${types[Math.floor(Math.random() * types.length)]} - Investigation`,
      type: types[Math.floor(Math.random() * types.length)],
      severity: severities[Math.floor(Math.random() * severities.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      reportedBy: `User ${Math.floor(Math.random() * 100) + 1}`,
      assignedTo: `Security Team ${Math.floor(Math.random() * 3) + 1}`,
      reportedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      description: 'Detailed investigation of security incident with impact assessment and remediation steps.',
      affectedSystems: ['Authentication Service', 'Invoice Management', 'API Gateway'],
      estimatedImpact: Math.random() > 0.5 ? 'High' : Math.random() > 0.5 ? 'Medium' : 'Low',
      resolutionTime: Math.floor(Math.random() * 48) + 1, // hours
      dpoNotified: Math.random() > 0.3,
      complianceImpact: Math.random() > 0.7
    }));
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'high':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'info':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'investigating':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'resolved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'closed':
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
      case 'monitoring':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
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
        return <Shield className="w-4 h-4 text-green-500" />;
      case 'info':
        return <Shield className="w-4 h-4 text-blue-500" />;
      default:
        return <Shield className="w-4 h-4 text-neutral-500" />;
    }
  };

  const filteredIncidents = incidents.filter(incident => {
    if (selectedFilter === 'all') return true;
    return incident.status === selectedFilter || incident.severity === selectedFilter;
  });

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diffMs = now - new Date(date);
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading security dashboard...</span>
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
            Security & Incident Response
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Monitor security incidents, vulnerabilities, and system health
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={loadSecurityData}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button 
            onClick={() => setShowNewIncidentModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Report Incident
          </button>
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {securityMetrics.alerts.filter(alert => alert.severity === 'critical' || alert.severity === 'high').length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-red-800 dark:text-red-200">
                Active Security Alerts
              </h4>
              <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                {securityMetrics.alerts.filter(alert => alert.severity === 'critical' || alert.severity === 'high').length} high-priority security alerts require immediate attention.
              </p>
              <button className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium mt-2">
                View All Alerts →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Security Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {securityMetrics.overview.openIncidents}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Open Incidents
              </div>
              <div className="text-xs text-red-600 dark:text-red-400 font-medium">
                {securityMetrics.overview.criticalIncidents} Critical
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {securityMetrics.overview.complianceScore}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Security Score
              </div>
              <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                <TrendingUp className="w-3 h-3" />
                +2.1% this month
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {securityMetrics.overview.resolvedThisMonth}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Resolved This Month
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Avg: {securityMetrics.overview.averageResolutionTime}h resolution
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {securityMetrics.vulnScans.vulnerabilities.critical + securityMetrics.vulnScans.vulnerabilities.high}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                High Risk Vulns
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Last scan: {new Date(securityMetrics.vulnScans.lastScan).toLocaleDateString()}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Security Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Incidents */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Recent Security Incidents
              </h3>
              <div className="flex gap-2">
                <select
                  className="input-primary text-sm"
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                >
                  <option value="all">All Incidents</option>
                  <option value="open">Open</option>
                  <option value="investigating">Investigating</option>
                  <option value="critical">Critical</option>
                  <option value="high">High Priority</option>
                </select>
                <button className="btn-secondary text-sm px-3 py-1">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredIncidents.slice(0, 10).map((incident) => (
                <div 
                  key={incident.id}
                  className="flex items-start gap-4 p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                  onClick={() => setSelectedIncident(incident)}
                >
                  <div className="flex-shrink-0">
                    {getSeverityIcon(incident.severity)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-medium text-neutral-900 dark:text-neutral-100 truncate">
                          {incident.title}
                        </h4>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                          {incident.description.slice(0, 80)}...
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                          <span>{incident.id}</span>
                          <span>•</span>
                          <span>{formatTimeAgo(incident.reportedAt)}</span>
                          <span>•</span>
                          <span>{incident.reportedBy}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-1 items-end">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(incident.severity)}`}>
                          {incident.severity.toUpperCase()}
                        </span>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(incident.status)}`}>
                          {incident.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                View All Incidents ({incidents.length}) →
              </button>
            </div>
          </Card>
        </div>

        {/* Security Alerts & Status */}
        <div className="space-y-6">
          {/* Real-time Alerts */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Real-time Alerts
              </h3>
              <Bell className="w-5 h-5 text-neutral-400" />
            </div>
            
            <div className="space-y-3">
              {securityMetrics.alerts.slice(0, 5).map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <div className="flex-shrink-0">
                    {getSeverityIcon(alert.severity)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">
                      {alert.type}
                    </h4>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                      {alert.description}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        {formatTimeAgo(alert.timestamp)}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                        {alert.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Vulnerability Summary */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Vulnerability Status
            </h3>
            
            <div className="space-y-3">
              {Object.entries(securityMetrics.vulnScans.vulnerabilities).map(([severity, count]) => (
                <div key={severity} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getSeverityIcon(severity)}
                    <span className="text-sm text-neutral-700 dark:text-neutral-300 capitalize">
                      {severity}
                    </span>
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(severity)}`}>
                    {count}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Next scan: {new Date(securityMetrics.vulnScans.nextScan).toLocaleDateString()}
              </div>
            </div>
          </Card>

          {/* Encryption Status */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Encryption Health
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Data at Rest</span>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  {securityMetrics.encryptionStatus.dataAtRest}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Data in Transit</span>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  {securityMetrics.encryptionStatus.dataInTransit}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Key Rotation</span>
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  {securityMetrics.encryptionStatus.keyRotation}
                </span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Next rotation: {new Date(securityMetrics.encryptionStatus.nextKeyRotation).toLocaleDateString()}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Security Trends Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Security Trends (Last 30 Days)
          </h3>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {securityMetrics.trends.reduce((sum, day) => sum + day.incidents, 0)}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Total Incidents
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {securityMetrics.trends.reduce((sum, day) => sum + day.threats, 0)}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Threats Detected
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {securityMetrics.trends.reduce((sum, day) => sum + day.vulnerabilities, 0)}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Vulnerabilities
            </div>
          </div>
        </div>
        
        {/* Simple trend visualization */}
        <div className="h-48 bg-neutral-50 dark:bg-neutral-800 rounded-lg flex items-center justify-center">
          <div className="text-neutral-500 dark:text-neutral-400">
            <BarChart3 className="w-8 h-8 mx-auto mb-2" />
            <span className="text-sm">Security trends chart would render here</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SecurityDashboard;