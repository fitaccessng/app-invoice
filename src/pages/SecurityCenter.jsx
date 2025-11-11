import React, { useState, useEffect } from 'react';
import { 
  Shield,
  AlertTriangle,
  Lock,
  Eye,
  EyeOff,
  Key,
  UserCheck,
  Clock,
  Activity,
  Download,
  RefreshCw,
  Settings
} from 'lucide-react';
import Card from '../components/Card';
import Table from '../components/Table';
import Chart from '../components/Chart';
import IncidentAlert from '../components/IncidentAlert';
import RiskMatrix from '../components/RiskMatrix';

const SecurityCenter = () => {
  const [securityData, setSecurityData] = useState({});
  const [incidents, setIncidents] = useState([]);
  const [showSensitiveData, setShowSensitiveData] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock security data
    const mockData = {
      overview: {
        securityScore: 94,
        threatsBlocked: 1247,
        incidentsResolved: 23,
        vulnerabilities: 3,
        lastScan: '2024-11-05T08:30:00Z'
      },
      threats: [
        { date: '2024-11-01', blocked: 45, resolved: 3, detected: 48 },
        { date: '2024-11-02', blocked: 52, resolved: 2, detected: 54 },
        { date: '2024-11-03', blocked: 38, resolved: 4, detected: 42 },
        { date: '2024-11-04', blocked: 41, resolved: 1, detected: 42 },
        { date: '2024-11-05', blocked: 47, resolved: 2, detected: 49 }
      ],
      vulnerabilities: [
        {
          id: 'CVE-2024-001',
          severity: 'high',
          title: 'Weak SSL/TLS Configuration',
          description: 'Server supports weak cipher suites',
          affected: 'Web Server',
          discovered: '2024-11-03',
          status: 'in-progress'
        },
        {
          id: 'CVE-2024-002',
          severity: 'medium',
          title: 'Outdated JavaScript Libraries',
          description: 'Client-side libraries with known vulnerabilities',
          affected: 'Frontend Application',
          discovered: '2024-11-01',
          status: 'resolved'
        },
        {
          id: 'CVE-2024-003',
          severity: 'low',
          title: 'Missing Security Headers',
          description: 'Some HTTP security headers not configured',
          affected: 'API Gateway',
          discovered: '2024-10-28',
          status: 'open'
        }
      ],
      accessLogs: [
        {
          id: 'log-001',
          timestamp: '2024-11-05T10:30:00Z',
          user: 'john.doe@company.com',
          action: 'Login',
          resource: 'Dashboard',
          ip: '192.168.1.100',
          status: 'success',
          riskLevel: 'low'
        },
        {
          id: 'log-002',
          timestamp: '2024-11-05T10:15:00Z',
          user: 'admin@company.com',
          action: 'User Creation',
          resource: 'User Management',
          ip: '10.0.0.50',
          status: 'success',
          riskLevel: 'medium'
        },
        {
          id: 'log-003',
          timestamp: '2024-11-05T09:45:00Z',
          user: 'unknown',
          action: 'Failed Login',
          resource: 'Authentication',
          ip: '185.234.72.45',
          status: 'failed',
          riskLevel: 'high'
        }
      ]
    };

    const mockIncidents = [
      {
        id: 'inc-001',
        type: 'threat',
        severity: 'high',
        title: 'Multiple Failed Login Attempts Detected',
        message: 'Suspicious login activity from IP 185.234.72.45 with 15+ failed attempts',
        timestamp: Date.now() - 300000, // 5 minutes ago
        autoClose: false
      },
      {
        id: 'inc-002',
        type: 'vulnerability',
        severity: 'medium',
        title: 'Security Scan Completed',
        message: 'Weekly security scan identified 1 new medium-severity vulnerability',
        timestamp: Date.now() - 1800000, // 30 minutes ago
        autoClose: true
      }
    ];

    setTimeout(() => {
      setSecurityData(mockData);
      setIncidents(mockIncidents);
      setLoading(false);
    }, 1000);
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      case 'high':
        return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/10';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 dark:text-yellow-400 dark:bg-yellow-900/10';
      case 'low':
        return 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/10';
      default:
        return 'text-gray-600 bg-gray-50 dark:text-gray-400 dark:bg-gray-900/10';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved':
        return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'in-progress':
        return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
      case 'open':
        return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high':
        return 'text-red-600 dark:text-red-400';
      case 'medium':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'low':
        return 'text-green-600 dark:text-green-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const vulnerabilityColumns = [
    {
      key: 'id',
      label: 'CVE ID',
      render: (value, row) => (
        <div>
          <div className="font-mono text-sm text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {new Date(row.discovered).toLocaleDateString()}
          </div>
        </div>
      )
    },
    {
      key: 'title',
      label: 'Title',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-sm text-neutral-600 dark:text-neutral-400">
            {row.affected}
          </div>
        </div>
      )
    },
    {
      key: 'severity',
      label: 'Severity',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(value)}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(value)}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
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
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="Download Report"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  const accessLogColumns = [
    {
      key: 'timestamp',
      label: 'Time',
      render: (value) => (
        <div className="text-sm">
          {new Date(value).toLocaleString()}
        </div>
      )
    },
    {
      key: 'user',
      label: 'User',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {showSensitiveData ? value : value.replace(/(.{3}).*(@.*)/, '$1***$2')}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {showSensitiveData ? row.ip : row.ip.replace(/\d+$/, 'xxx')}
          </div>
        </div>
      )
    },
    {
      key: 'action',
      label: 'Action',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {row.resource}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'success' 
            ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
            : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
        }`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    },
    {
      key: 'riskLevel',
      label: 'Risk',
      render: (value) => (
        <span className={`font-semibold ${getRiskColor(value)}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      )
    }
  ];

  const dismissIncident = (incidentId) => {
    setIncidents(prev => prev.filter(inc => inc.id !== incidentId));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Active Incidents */}
      <div className="space-y-3">
        {incidents.map((incident) => (
          <IncidentAlert
            key={incident.id}
            incident={incident}
            onDismiss={() => dismissIncident(incident.id)}
          />
        ))}
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Security Center
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Monitor security threats, vulnerabilities, and access controls
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={() => setShowSensitiveData(!showSensitiveData)}
            className="btn-secondary flex items-center gap-2"
          >
            {showSensitiveData ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showSensitiveData ? 'Hide' : 'Show'} Details
          </button>
          <button className="btn-primary flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {securityData.overview?.securityScore}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Security Score</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Lock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {securityData.overview?.threatsBlocked?.toLocaleString()}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Threats Blocked</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {securityData.overview?.vulnerabilities}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Open Vulnerabilities</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Activity className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {securityData.overview?.incidentsResolved}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Incidents Resolved</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Threat Activity Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Threat Activity (Last 5 Days)
        </h3>
        <Chart
          type="bar"
          data={securityData.threats || []}
          xAxisKey="date"
          series={[
            { key: 'detected', name: 'Detected', color: '#EF4444' },
            { key: 'blocked', name: 'Blocked', color: '#22C55E' },
            { key: 'resolved', name: 'Resolved', color: '#3B82F6' }
          ]}
          height={300}
        />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Matrix */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Security Risk Matrix
          </h3>
          <RiskMatrix
            risks={[
              { id: 1, name: 'SQL Injection', impact: 5, probability: 2 },
              { id: 2, name: 'XSS Attack', impact: 3, probability: 4 },
              { id: 3, name: 'Data Breach', impact: 5, probability: 1 },
              { id: 4, name: 'Insider Threat', impact: 4, probability: 2 },
              { id: 5, name: 'Phishing', impact: 3, probability: 3 }
            ]}
          />
        </Card>

        {/* Security Metrics */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Security Metrics
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-neutral-600 dark:text-neutral-400">Password Strength</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">85%</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-neutral-600 dark:text-neutral-400">2FA Adoption</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                </div>
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">72%</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-neutral-600 dark:text-neutral-400">Patch Coverage</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '91%' }}></div>
                </div>
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">91%</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-neutral-600 dark:text-neutral-400">Firewall Rules</span>
              <div className="flex items-center gap-2">
                <div className="w-24 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '96%' }}></div>
                </div>
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">96%</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Vulnerabilities Table */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Security Vulnerabilities
          </h3>
          <button className="btn-secondary flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Configure Scan
          </button>
        </div>
        <Table
          columns={vulnerabilityColumns}
          data={securityData.vulnerabilities || []}
          pagination={false}
          searchable={true}
        />
      </Card>

      {/* Access Logs */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Recent Access Activity
          </h3>
          <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
            <Clock className="w-4 h-4" />
            Last updated: {new Date(securityData.overview?.lastScan || Date.now()).toLocaleString()}
          </div>
        </div>
        <Table
          columns={accessLogColumns}
          data={securityData.accessLogs || []}
          pagination={true}
          searchable={false}
        />
      </Card>
    </div>
  );
};

export default SecurityCenter;