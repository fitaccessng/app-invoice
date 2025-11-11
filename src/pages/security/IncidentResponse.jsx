import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  Users,
  FileText,
  Send,
  Filter,
  Search,
  Download,
  Eye,
  Edit,
  Trash2,
  Plus,
  AlertCircle,
  TrendingUp,
  Activity,
  Calendar,
  User,
  Building,
  MapPin,
  Phone,
  Mail,
  Tag
} from 'lucide-react';
import Card from '../../components/Card';

const IncidentResponse = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [showNewIncidentForm, setShowNewIncidentForm] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadIncidents();
  }, []);

  const loadIncidents = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate realistic incident data
      setIncidents(generateMockIncidents());
    } catch (error) {
      console.error('Failed to load incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockIncidents = () => {
    const severities = ['critical', 'high', 'medium', 'low'];
    const statuses = ['open', 'investigating', 'contained', 'resolved', 'closed'];
    const types = [
      'Data Breach', 'Unauthorized Access', 'Malware Detection', 
      'DDoS Attack', 'Phishing Attempt', 'System Vulnerability',
      'Compliance Violation', 'Insider Threat', 'API Abuse'
    ];
    const affectedSystems = [
      'Invoice Processing', 'User Authentication', 'Tax Computation',
      'Database Server', 'API Gateway', 'File Storage', 'Email System'
    ];

    return Array.from({ length: 25 }, (_, i) => {
      const createdDate = new Date();
      createdDate.setDate(createdDate.getDate() - Math.floor(Math.random() * 30));
      
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const resolvedDate = status === 'resolved' || status === 'closed' ? 
        new Date(createdDate.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000) : null;

      return {
        id: `INC-${String(i + 1).padStart(5, '0')}`,
        title: types[Math.floor(Math.random() * types.length)],
        description: `Security incident detected in ${affectedSystems[Math.floor(Math.random() * affectedSystems.length)]} requiring immediate attention.`,
        severity: severities[Math.floor(Math.random() * severities.length)],
        status: status,
        reportedBy: ['John Doe', 'Jane Smith', 'Security System', 'Admin User'][Math.floor(Math.random() * 4)],
        assignedTo: status !== 'open' ? ['Security Team', 'IT Admin', 'Incident Handler'][Math.floor(Math.random() * 3)] : 'Unassigned',
        affectedSystem: affectedSystems[Math.floor(Math.random() * affectedSystems.length)],
        affectedUsers: Math.floor(Math.random() * 500),
        detectionMethod: ['Automated Monitoring', 'User Report', 'Security Scan', 'Log Analysis'][Math.floor(Math.random() * 4)],
        createdAt: createdDate,
        resolvedAt: resolvedDate,
        responseTime: resolvedDate ? Math.floor((resolvedDate - createdDate) / (1000 * 60 * 60)) : null,
        containmentActions: [
          'Isolated affected systems',
          'Blocked suspicious IPs',
          'Disabled compromised accounts',
          'Applied security patches'
        ],
        rootCause: status === 'resolved' ? 'Investigation completed, security measures updated' : null,
        impact: ['High', 'Medium', 'Low', 'Critical'][Math.floor(Math.random() * 4)],
        category: types[Math.floor(Math.random() * types.length)]
      };
    });
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'high':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'investigating':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'contained':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'resolved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'closed':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const filteredIncidents = incidents.filter(incident => {
    const matchesSeverity = filterSeverity === 'all' || incident.severity === filterSeverity;
    const matchesStatus = filterStatus === 'all' || incident.status === filterStatus;
    const matchesSearch = incident.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.affectedSystem.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSeverity && matchesStatus && matchesSearch;
  });

  const stats = {
    total: incidents.length,
    open: incidents.filter(i => i.status === 'open').length,
    investigating: incidents.filter(i => i.status === 'investigating').length,
    critical: incidents.filter(i => i.severity === 'critical').length,
    avgResponseTime: incidents.filter(i => i.responseTime).reduce((sum, i) => sum + i.responseTime, 0) / 
                     incidents.filter(i => i.responseTime).length || 0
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
            Incident Response
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Security incident tracking and response management
          </p>
        </div>
        <button
          onClick={() => setShowNewIncidentForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Report Incident</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Incidents</p>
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
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Open</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">{stats.open}</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Investigating</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">{stats.investigating}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Critical</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mt-1">{stats.critical}</p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <Shield className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Avg Response</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                {stats.avgResponseTime.toFixed(0)}h
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search incidents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
            />
          </div>

          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="investigating">Investigating</option>
            <option value="contained">Contained</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <button
            onClick={loadIncidents}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors"
          >
            <Download className="w-5 h-5" />
            <span>Export Report</span>
          </button>
        </div>
      </Card>

      {/* Incidents Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Affected System
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
              {filteredIncidents.map((incident) => (
                <tr key={incident.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">
                      {incident.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-neutral-900 dark:text-white font-medium">
                      {incident.title}
                    </div>
                    <div className="text-sm text-neutral-500 dark:text-neutral-400 truncate max-w-xs">
                      {incident.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(incident.severity)}`}>
                      {incident.severity.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(incident.status)}`}>
                      {incident.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900 dark:text-white">
                    {incident.affectedSystem}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900 dark:text-white">
                    {incident.assignedTo}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 dark:text-neutral-400">
                    {incident.createdAt.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedIncident(incident)}
                        className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded"
                      >
                        <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded">
                        <Edit className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Incident Detail Modal */}
      {selectedIncident && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {selectedIncident.id}
                  </h2>
                  <p className="text-neutral-600 dark:text-neutral-400 mt-1">
                    {selectedIncident.title}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedIncident(null)}
                  className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg"
                >
                  <XCircle className="w-6 h-6 text-neutral-500" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Severity
                  </h3>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(selectedIncident.severity)}`}>
                    {selectedIncident.severity.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Status
                  </h3>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedIncident.status)}`}>
                    {selectedIncident.status.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Reported By
                  </h3>
                  <p className="text-neutral-900 dark:text-white">{selectedIncident.reportedBy}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Assigned To
                  </h3>
                  <p className="text-neutral-900 dark:text-white">{selectedIncident.assignedTo}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Affected System
                  </h3>
                  <p className="text-neutral-900 dark:text-white">{selectedIncident.affectedSystem}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Affected Users
                  </h3>
                  <p className="text-neutral-900 dark:text-white">{selectedIncident.affectedUsers} users</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Detection Method
                  </h3>
                  <p className="text-neutral-900 dark:text-white">{selectedIncident.detectionMethod}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Response Time
                  </h3>
                  <p className="text-neutral-900 dark:text-white">
                    {selectedIncident.responseTime ? `${selectedIncident.responseTime} hours` : 'Ongoing'}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                  Description
                </h3>
                <p className="text-neutral-900 dark:text-white">
                  {selectedIncident.description}
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                  Containment Actions
                </h3>
                <ul className="list-disc list-inside space-y-1">
                  {selectedIncident.containmentActions.map((action, index) => (
                    <li key={index} className="text-neutral-900 dark:text-white">
                      {action}
                    </li>
                  ))}
                </ul>
              </div>

              {selectedIncident.rootCause && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-2">
                    Root Cause Analysis
                  </h3>
                  <p className="text-neutral-900 dark:text-white">
                    {selectedIncident.rootCause}
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default IncidentResponse;
