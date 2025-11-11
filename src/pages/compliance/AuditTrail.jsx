import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  Search, 
  Filter, 
  Download, 
  Calendar,
  User,
  Clock,
  MapPin,
  Activity,
  AlertTriangle,
  CheckCircle,
  FileText,
  Hash,
  Settings,
  RefreshCw
} from 'lucide-react';
import Card from '../../components/Card';

const AuditTrail = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [userFilter, setUserFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('today');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState('timestamp');
  const [sortDirection, setSortDirection] = useState('desc');

  const itemsPerPage = 20;

  useEffect(() => {
    loadAuditLogs();
  }, []);

  const loadAuditLogs = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAuditLogs(generateMockAuditLogs());
    } catch (error) {
      console.error('Failed to load audit logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockAuditLogs = () => {
    const actions = [
      'User Login', 'User Logout', 'Invoice Upload', 'Invoice Validation', 'Invoice Submission',
      'Settings Change', 'User Created', 'User Updated', 'Role Changed', 'Password Reset',
      'Document Downloaded', 'Report Generated', 'License Updated', 'Compliance Check',
      'Data Export', 'Data Import', 'API Access', 'File Deletion', 'Backup Created',
      'System Maintenance', 'Security Alert', 'Audit Report', 'Certificate Renewal'
    ];

    const users = [
      'Admin User', 'John Doe', 'Jane Smith', 'Michael Johnson', 'Sarah Wilson',
      'David Brown', 'Lisa Davis', 'Robert Garcia', 'Maria Rodriguez', 'System Process'
    ];

    const ipAddresses = [
      '192.168.1.10', '10.0.0.15', '172.16.0.5', '203.0.113.45', '198.51.100.23',
      '192.168.1.25', '10.0.0.30', '172.16.0.12', '203.0.113.67', '198.51.100.89'
    ];

    const locations = [
      'Lagos, Nigeria', 'Abuja, Nigeria', 'Port Harcourt, Nigeria', 'Kano, Nigeria',
      'Ibadan, Nigeria', 'Benin City, Nigeria', 'Enugu, Nigeria', 'Kaduna, Nigeria'
    ];

    const statuses = ['success', 'warning', 'error', 'info'];
    const severities = ['low', 'medium', 'high', 'critical'];

    return Array.from({ length: 500 }, (_, i) => {
      const timestamp = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000); // Last 30 days
      const action = actions[Math.floor(Math.random() * actions.length)];
      const user = users[Math.floor(Math.random() * users.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const severity = severities[Math.floor(Math.random() * severities.length)];

      return {
        id: `LOG-${String(i + 1).padStart(6, '0')}`,
        timestamp,
        action,
        user,
        userId: `USR-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        ipAddress: ipAddresses[Math.floor(Math.random() * ipAddresses.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        status,
        severity,
        description: generateDescription(action, user, status),
        resourceId: action.includes('Invoice') ? `INV-${Math.floor(Math.random() * 10000)}` : null,
        sessionId: `SES-${Math.random().toString(36).substr(2, 16)}`,
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        metadata: generateMetadata(action),
        complianceRelevant: Math.random() > 0.7,
      };
    });
  };

  const generateDescription = (action, user, status) => {
    const descriptions = {
      'User Login': `${user} successfully logged into the system`,
      'User Logout': `${user} logged out of the system`,
      'Invoice Upload': `${user} uploaded a new invoice for validation`,
      'Invoice Validation': `Invoice validation ${status === 'success' ? 'completed successfully' : 'failed'}`,
      'Invoice Submission': `Invoice submitted to FIRS ${status === 'success' ? 'successfully' : 'with errors'}`,
      'Settings Change': `${user} modified system settings`,
      'User Created': `New user account created for ${user}`,
      'User Updated': `User profile updated for ${user}`,
      'Role Changed': `User role changed for ${user}`,
      'Password Reset': `Password reset initiated for ${user}`,
      'Document Downloaded': `${user} downloaded compliance document`,
      'Report Generated': `${user} generated compliance report`,
      'License Updated': `Software license updated by ${user}`,
      'Compliance Check': `Automated compliance check ${status === 'success' ? 'passed' : 'failed'}`,
      'Data Export': `${user} exported data for compliance audit`,
      'Data Import': `${user} imported data from external source`,
      'API Access': `API endpoint accessed by ${user}`,
      'File Deletion': `${user} deleted file from system`,
      'Backup Created': `System backup created automatically`,
      'System Maintenance': `System maintenance performed by ${user}`,
      'Security Alert': `Security alert triggered for ${user}`,
      'Audit Report': `Audit report generated by ${user}`,
      'Certificate Renewal': `Security certificate renewed by ${user}`,
    };

    return descriptions[action] || `${action} performed by ${user}`;
  };

  const generateMetadata = (action) => {
    const baseMetadata = {
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      platform: 'web',
      version: '1.0.0'
    };

    if (action.includes('Invoice')) {
      return {
        ...baseMetadata,
        invoiceType: 'XML',
        fileSize: Math.floor(Math.random() * 1000) + 'KB',
        validationRules: ['UBL 2.1', 'Nigerian VAT', 'TIN Format']
      };
    }

    if (action.includes('Login') || action.includes('Logout')) {
      return {
        ...baseMetadata,
        authMethod: 'MFA',
        deviceFingerprint: Math.random().toString(36).substr(2, 16)
      };
    }

    return baseMetadata;
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'info':
        return <Activity className="w-4 h-4 text-blue-500" />;
      default:
        return <Activity className="w-4 h-4 text-neutral-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'error':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'info':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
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
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = 
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesAction = actionFilter === 'all' || log.action === actionFilter;
    const matchesUser = userFilter === 'all' || log.user === userFilter;

    const matchesDate = (() => {
      if (dateFilter === 'all') return true;
      const now = new Date();
      const logDate = new Date(log.timestamp);
      
      switch (dateFilter) {
        case 'today':
          return logDate.toDateString() === now.toDateString();
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return logDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
          return logDate >= monthAgo;
        default:
          return true;
      }
    })();

    return matchesSearch && matchesAction && matchesUser && matchesDate;
  });

  const sortedLogs = [...filteredLogs].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];

    if (sortField === 'timestamp') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const paginatedLogs = sortedLogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(sortedLogs.length / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const uniqueActions = [...new Set(auditLogs.map(log => log.action))];
  const uniqueUsers = [...new Set(auditLogs.map(log => log.user))];

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-NG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <RefreshCw className="w-6 h-6 text-primary-600 animate-spin" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading audit trail...</span>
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
            Audit Trail
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Complete audit log of all system activities and compliance events
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={loadAuditLogs}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Configure
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Logs
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {auditLogs.length.toLocaleString()}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Total Events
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
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {auditLogs.filter(log => log.status === 'success').length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Successful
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
                {auditLogs.filter(log => log.status === 'error').length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Errors
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {auditLogs.filter(log => log.complianceRelevant).length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Compliance Events
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search logs..."
                className="input-primary pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <select
            className="input-primary"
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
          >
            <option value="all">All Actions</option>
            {uniqueActions.map(action => (
              <option key={action} value={action}>{action}</option>
            ))}
          </select>
          
          <select
            className="input-primary"
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
          >
            <option value="all">All Users</option>
            {uniqueUsers.map(user => (
              <option key={user} value={user}>{user}</option>
            ))}
          </select>
          
          <select
            className="input-primary"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
        </div>
      </Card>

      {/* Audit Logs Table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
              <tr>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300"
                  onClick={() => handleSort('timestamp')}
                >
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Timestamp
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300"
                  onClick={() => handleSort('action')}
                >
                  Action
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300"
                  onClick={() => handleSort('user')}
                >
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    User
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    Location
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-neutral-900 divide-y divide-neutral-200 dark:divide-neutral-700">
              {paginatedLogs.map((log) => (
                <tr 
                  key={log.id}
                  className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="text-sm text-neutral-900 dark:text-neutral-100">
                      {formatTimestamp(log.timestamp)}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {log.id}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(log.status)}
                      <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {log.action}
                      </span>
                    </div>
                    {log.resourceId && (
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                        {log.resourceId}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {log.user}
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        {log.userId}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md">
                      {log.description}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                      IP: {log.ipAddress}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(log.status)}`}>
                      {log.status.toUpperCase()}
                    </span>
                    {log.complianceRelevant && (
                      <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        Compliance
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(log.severity)}`}>
                      {log.severity.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {log.location}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                      Session: {log.sessionId.slice(0, 8)}...
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                      <button 
                        className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors"
                        title="Download Log"
                      >
                        <Download className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center justify-between">
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedLogs.length)} of {sortedLogs.length} logs
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="btn-secondary px-3 py-1 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                <div className="flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1;
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 text-sm rounded ${
                          currentPage === page
                            ? 'bg-primary-600 text-white'
                            : 'hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-400'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                  {totalPages > 5 && (
                    <>
                      <span className="px-2 text-neutral-400">...</span>
                      <button
                        onClick={() => setCurrentPage(totalPages)}
                        className={`px-3 py-1 text-sm rounded ${
                          currentPage === totalPages
                            ? 'bg-primary-600 text-white'
                            : 'hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-400'
                        }`}
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                </div>
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="btn-secondary px-3 py-1 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AuditTrail;