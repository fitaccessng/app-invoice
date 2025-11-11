import React, { useState, useEffect } from 'react';
import { 
  Globe,
  Key,
  Activity,
  BarChart3,
  Clock,
  AlertCircle,
  CheckCircle,
  Settings,
  Plus,
  Eye,
  Copy,
  RefreshCw,
  Download,
  Filter
} from 'lucide-react';
import Card from '../components/Card';
import Table from '../components/Table';
import Chart from '../components/Chart';
import Modal from '../components/Modal';

const APIGateway = () => {
  const [apiData, setApiData] = useState({});
  const [selectedAPI, setSelectedAPI] = useState(null);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newApiKey, setNewApiKey] = useState('');
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('24h');

  useEffect(() => {
    // Mock API data
    const mockData = {
      stats: {
        totalRequests: 125847,
        successRate: 99.2,
        avgResponseTime: 245,
        activeKeys: 23,
        rateLimitHits: 156
      },
      requestTrends: [
        { time: '00:00', requests: 1245, errors: 12, latency: 234 },
        { time: '04:00', requests: 892, errors: 5, latency: 198 },
        { time: '08:00', requests: 2341, errors: 23, latency: 267 },
        { time: '12:00', requests: 3456, errors: 34, latency: 298 },
        { time: '16:00', requests: 2987, errors: 19, latency: 245 },
        { time: '20:00', requests: 1876, errors: 8, latency: 223 }
      ],
      endpoints: [
        {
          id: 'ep-001',
          path: '/api/v1/invoices/validate',
          method: 'POST',
          description: 'Validate invoice data',
          requests24h: 45672,
          avgLatency: 234,
          errorRate: 0.8,
          status: 'active',
          rateLimit: '1000/hour',
          lastUsed: '2024-11-05T10:30:00Z'
        },
        {
          id: 'ep-002',
          path: '/api/v1/invoices/irn/generate',
          method: 'POST',
          description: 'Generate IRN for validated invoices',
          requests24h: 23451,
          avgLatency: 456,
          errorRate: 1.2,
          status: 'active',
          rateLimit: '500/hour',
          lastUsed: '2024-11-05T10:25:00Z'
        },
        {
          id: 'ep-003',
          path: '/api/v1/compliance/status',
          method: 'GET',
          description: 'Get compliance framework status',
          requests24h: 8923,
          avgLatency: 123,
          errorRate: 0.3,
          status: 'active',
          rateLimit: '2000/hour',
          lastUsed: '2024-11-05T10:28:00Z'
        },
        {
          id: 'ep-004',
          path: '/api/v1/reports/generate',
          method: 'POST',
          description: 'Generate compliance reports',
          requests24h: 456,
          avgLatency: 2345,
          errorRate: 2.1,
          status: 'degraded',
          rateLimit: '100/hour',
          lastUsed: '2024-11-05T09:45:00Z'
        }
      ],
      apiKeys: [
        {
          id: 'key-001',
          name: 'Production API Key',
          keyPreview: 'ak_prod_1234...7890',
          client: 'Enterprise Client A',
          permissions: ['invoices:read', 'invoices:write', 'compliance:read'],
          requests24h: 15678,
          rateLimit: '5000/hour',
          status: 'active',
          created: '2024-10-15',
          lastUsed: '2024-11-05T10:30:00Z',
          expiresAt: '2024-12-31'
        },
        {
          id: 'key-002',
          name: 'Development API Key',
          keyPreview: 'ak_dev_2345...8901',
          client: 'Internal Development',
          permissions: ['invoices:read', 'compliance:read'],
          requests24h: 2341,
          rateLimit: '1000/hour',
          status: 'active',
          created: '2024-10-20',
          lastUsed: '2024-11-05T09:15:00Z',
          expiresAt: '2024-11-30'
        },
        {
          id: 'key-003',
          name: 'Testing API Key',
          keyPreview: 'ak_test_3456...9012',
          client: 'QA Team',
          permissions: ['invoices:read'],
          requests24h: 123,
          rateLimit: '500/hour',
          status: 'inactive',
          created: '2024-09-01',
          lastUsed: '2024-10-28T14:20:00Z',
          expiresAt: '2024-12-01'
        }
      ]
    };

    setTimeout(() => {
      setApiData(mockData);
      setLoading(false);
    }, 1000);
  }, [timeRange]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'degraded':
        return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
      case 'inactive':
        return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
      case 'error':
        return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const getMethodColor = (method) => {
    switch (method) {
      case 'GET':
        return 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'POST':
        return 'text-blue-700 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/20';
      case 'PUT':
        return 'text-orange-700 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/20';
      case 'DELETE':
        return 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      default:
        return 'text-gray-700 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const generateApiKey = () => {
    const key = `ak_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    setNewApiKey(key);
    setShowCreateModal(false);
    setShowKeyModal(true);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  const endpointColumns = [
    {
      key: 'method',
      label: 'Method',
      render: (value) => (
        <span className={`px-2 py-1 rounded text-xs font-semibold ${getMethodColor(value)}`}>
          {value}
        </span>
      )
    },
    {
      key: 'path',
      label: 'Endpoint',
      render: (value, row) => (
        <div>
          <div className="font-mono text-sm text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {row.description}
          </div>
        </div>
      )
    },
    {
      key: 'requests24h',
      label: 'Requests (24h)',
      render: (value) => (
        <div className="text-right">
          <div className="font-semibold text-neutral-900 dark:text-neutral-100">
            {value.toLocaleString()}
          </div>
        </div>
      )
    },
    {
      key: 'avgLatency',
      label: 'Avg Latency',
      render: (value) => (
        <div className="text-right">
          <span className={`font-semibold ${
            value < 200 ? 'text-green-600 dark:text-green-400' :
            value < 500 ? 'text-yellow-600 dark:text-yellow-400' :
            'text-red-600 dark:text-red-400'
          }`}>
            {value}ms
          </span>
        </div>
      )
    },
    {
      key: 'errorRate',
      label: 'Error Rate',
      render: (value) => (
        <div className="text-right">
          <span className={`font-semibold ${
            value < 1 ? 'text-green-600 dark:text-green-400' :
            value < 2 ? 'text-yellow-600 dark:text-yellow-400' :
            'text-red-600 dark:text-red-400'
          }`}>
            {value}%
          </span>
        </div>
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
            onClick={() => setSelectedAPI(row)}
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  const apiKeyColumns = [
    {
      key: 'name',
      label: 'Name',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
            {row.keyPreview}
          </div>
        </div>
      )
    },
    {
      key: 'client',
      label: 'Client',
      render: (value) => (
        <div className="text-neutral-900 dark:text-neutral-100">
          {value}
        </div>
      )
    },
    {
      key: 'requests24h',
      label: 'Usage (24h)',
      render: (value, row) => (
        <div>
          <div className="font-semibold text-neutral-900 dark:text-neutral-100">
            {value.toLocaleString()}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            Limit: {row.rateLimit}
          </div>
        </div>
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
      key: 'expiresAt',
      label: 'Expires',
      render: (value) => {
        const isExpiringSoon = new Date(value) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        return (
          <div className={isExpiringSoon ? 'text-red-600 dark:text-red-400' : 'text-neutral-900 dark:text-neutral-100'}>
            {new Date(value).toLocaleDateString()}
          </div>
        );
      }
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => copyToClipboard(row.keyPreview)}
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="Copy Key"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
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
            API Gateway
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Manage API endpoints, keys, and monitor usage
          </p>
        </div>
        
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create API Key
          </button>
        </div>
      </div>

      {/* API Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {apiData.stats?.totalRequests?.toLocaleString()}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Requests</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {apiData.stats?.successRate}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Success Rate</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {apiData.stats?.avgResponseTime}ms
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Avg Response</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Key className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {apiData.stats?.activeKeys}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Active Keys</div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {apiData.stats?.rateLimitHits}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Rate Limit Hits</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Request Trends Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          API Request Trends
        </h3>
        <Chart
          type="area"
          data={apiData.requestTrends || []}
          xAxisKey="time"
          series={[
            { key: 'requests', name: 'Requests', color: '#3B82F6' },
            { key: 'errors', name: 'Errors', color: '#EF4444' }
          ]}
          height={300}
        />
      </Card>

      {/* API Endpoints */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            API Endpoints
          </h3>
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
        <Table
          columns={endpointColumns}
          data={apiData.endpoints || []}
          pagination={true}
          searchable={true}
          exportable={true}
        />
      </Card>

      {/* API Keys */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            API Keys
          </h3>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Usage
          </button>
        </div>
        <Table
          columns={apiKeyColumns}
          data={apiData.apiKeys || []}
          pagination={true}
          searchable={true}
        />
      </Card>

      {/* Create API Key Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New API Key"
      >
        <form onSubmit={(e) => { e.preventDefault(); generateApiKey(); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Key Name
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
              placeholder="Enter key name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Client
            </label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
              placeholder="Client name or organization"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Permissions
            </label>
            <div className="space-y-2">
              {['invoices:read', 'invoices:write', 'compliance:read', 'reports:read'].map((permission) => (
                <label key={permission} className="flex items-center">
                  <input
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                  />
                  <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                    {permission}
                  </span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Rate Limit
            </label>
            <select className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800">
              <option value="500">500 requests/hour</option>
              <option value="1000">1,000 requests/hour</option>
              <option value="5000">5,000 requests/hour</option>
              <option value="10000">10,000 requests/hour</option>
            </select>
          </div>
          
          <div className="flex gap-3 pt-4">
            <button type="submit" className="btn-primary flex-1">
              Generate Key
            </button>
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* API Key Display Modal */}
      <Modal
        isOpen={showKeyModal}
        onClose={() => setShowKeyModal(false)}
        title="New API Key Generated"
      >
        <div className="space-y-4">
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
              <div>
                <div className="font-medium text-yellow-800 dark:text-yellow-200">
                  Important: Save this key now
                </div>
                <div className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                  This is the only time you'll be able to see the full API key. Make sure to copy and store it securely.
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              API Key
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newApiKey}
                readOnly
                className="flex-1 px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-neutral-50 dark:bg-neutral-700 font-mono text-sm"
              />
              <button
                onClick={() => copyToClipboard(newApiKey)}
                className="btn-secondary flex items-center gap-2"
              >
                <Copy className="w-4 h-4" />
                Copy
              </button>
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setShowKeyModal(false)}
              className="btn-primary flex-1"
            >
              I've Saved the Key
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default APIGateway;