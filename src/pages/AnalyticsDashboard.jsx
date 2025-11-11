import React, { useState, useEffect } from 'react';
import { 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  FileText,
  DollarSign,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  Eye,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import Card from '../components/Card';
import Chart from '../components/Chart';
import Table from '../components/Table';

const AnalyticsDashboard = () => {
  const [analyticsData, setAnalyticsData] = useState({});
  const [timeRange, setTimeRange] = useState('30days');
  const [selectedMetric, setSelectedMetric] = useState('invoices');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock analytics data
    const mockData = {
      overview: {
        totalInvoices: 15847,
        totalValue: 2847650000, // in NGN
        activeUsers: 234,
        complianceScore: 94.2,
        growthRate: 12.5,
        errorRate: 1.8
      },
      trends: {
        invoices: [
          { date: '2024-10-01', value: 1245, volume: 185000000 },
          { date: '2024-10-08', value: 1356, volume: 203000000 },
          { date: '2024-10-15', value: 1478, volume: 221000000 },
          { date: '2024-10-22', value: 1523, volume: 234000000 },
          { date: '2024-10-29', volume: 245000000 },
          { date: '2024-11-05', value: 1612, volume: 268000000 }
        ],
        users: [
          { date: '2024-10-01', active: 189, new: 12 },
          { date: '2024-10-08', active: 203, new: 18 },
          { date: '2024-10-15', active: 221, new: 15 },
          { date: '2024-10-22', active: 234, new: 21 },
          { date: '2024-10-29', active: 245, new: 19 },
          { date: '2024-11-05', active: 267, new: 23 }
        ],
        compliance: [
          { date: '2024-10-01', ndpc: 91, nitda: 88, iso27001: 85 },
          { date: '2024-10-08', ndpc: 92, nitda: 89, iso27001: 86 },
          { date: '2024-10-15', ndpc: 93, nitda: 90, iso27001: 87 },
          { date: '2024-10-22', ndpc: 94, nitda: 91, iso27001: 88 },
          { date: '2024-10-29', ndpc: 94, nitda: 92, iso27001: 89 },
          { date: '2024-11-05', ndpc: 95, nitda: 93, iso27001: 90 }
        ]
      },
      topClients: [
        { 
          name: 'Enterprise Corp Ltd', 
          invoices: 2341, 
          value: 456000000, 
          growth: 15.2, 
          lastActivity: '2024-11-05T10:30:00Z' 
        },
        { 
          name: 'Tech Solutions Inc', 
          invoices: 1876, 
          value: 312000000, 
          growth: 8.7, 
          lastActivity: '2024-11-05T09:45:00Z' 
        },
        { 
          name: 'Digital Services Ltd', 
          invoices: 1543, 
          value: 278000000, 
          growth: -2.1, 
          lastActivity: '2024-11-04T16:20:00Z' 
        },
        { 
          name: 'Manufacturing Co', 
          invoices: 1234, 
          value: 234000000, 
          growth: 22.3, 
          lastActivity: '2024-11-05T08:15:00Z' 
        },
        { 
          name: 'Consulting Partners', 
          invoices: 987, 
          value: 189000000, 
          growth: 5.6, 
          lastActivity: '2024-11-03T14:30:00Z' 
        }
      ],
      sectorAnalysis: [
        { sector: 'Technology', percentage: 28.5, value: 812000000, count: 4523 },
        { sector: 'Manufacturing', percentage: 22.1, value: 629000000, count: 3501 },
        { sector: 'Services', percentage: 18.7, value: 532000000, count: 2967 },
        { sector: 'Healthcare', percentage: 12.3, value: 350000000, count: 1945 },
        { sector: 'Finance', percentage: 9.8, value: 279000000, count: 1553 },
        { sector: 'Other', percentage: 8.6, value: 245000000, count: 1358 }
      ],
      recentActivity: [
        {
          id: 'act-001',
          type: 'invoice_processed',
          description: 'Bulk invoice validation completed',
          user: 'Enterprise Corp Ltd',
          timestamp: '2024-11-05T10:30:00Z',
          value: 25000000,
          count: 45
        },
        {
          id: 'act-002',
          type: 'compliance_check',
          description: 'NDPC compliance assessment',
          user: 'System Automated',
          timestamp: '2024-11-05T09:15:00Z',
          score: 94
        },
        {
          id: 'act-003',
          type: 'user_registration',
          description: 'New organization registered',
          user: 'Tech Innovations Ltd',
          timestamp: '2024-11-05T08:45:00Z'
        }
      ]
    };

    setTimeout(() => {
      setAnalyticsData(mockData);
      setLoading(false);
    }, 1000);
  }, [timeRange]);

  const formatCurrency = (amount) => {
    if (amount >= 1000000000) {
      return `₦${(amount / 1000000000).toFixed(1)}B`;
    } else if (amount >= 1000000) {
      return `₦${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `₦${(amount / 1000).toFixed(1)}K`;
    }
    return `₦${amount.toLocaleString()}`;
  };

  const getGrowthIcon = (growth) => {
    if (growth > 0) {
      return <ArrowUpRight className="w-4 h-4 text-green-600 dark:text-green-400" />;
    } else if (growth < 0) {
      return <ArrowDownRight className="w-4 h-4 text-red-600 dark:text-red-400" />;
    }
    return null;
  };

  const getGrowthColor = (growth) => {
    if (growth > 0) return 'text-green-600 dark:text-green-400';
    if (growth < 0) return 'text-red-600 dark:text-red-400';
    return 'text-neutral-600 dark:text-neutral-400';
  };

  const clientColumns = [
    {
      key: 'name',
      label: 'Client',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            Last active: {new Date(row.lastActivity).toLocaleDateString()}
          </div>
        </div>
      )
    },
    {
      key: 'invoices',
      label: 'Invoices',
      render: (value) => (
        <div className="text-right font-semibold text-neutral-900 dark:text-neutral-100">
          {value.toLocaleString()}
        </div>
      )
    },
    {
      key: 'value',
      label: 'Total Value',
      render: (value) => (
        <div className="text-right font-semibold text-neutral-900 dark:text-neutral-100">
          {formatCurrency(value)}
        </div>
      )
    },
    {
      key: 'growth',
      label: 'Growth',
      render: (value) => (
        <div className={`text-right font-semibold flex items-center justify-end gap-1 ${getGrowthColor(value)}`}>
          {getGrowthIcon(value)}
          {Math.abs(value).toFixed(1)}%
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: () => (
        <button
          className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          title="View Details"
        >
          <Eye className="w-4 h-4" />
        </button>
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
            Analytics Dashboard
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Comprehensive insights and performance metrics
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
            <option value="1year">Last year</option>
          </select>
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {analyticsData.overview?.totalInvoices?.toLocaleString()}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Invoices</div>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="text-sm text-green-600 dark:text-green-400 font-medium">
              +{analyticsData.overview?.growthRate}% from last month
            </span>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatCurrency(analyticsData.overview?.totalValue || 0)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Total Value</div>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="text-sm text-green-600 dark:text-green-400 font-medium">
              +18.2% from last month
            </span>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {analyticsData.overview?.activeUsers}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Active Users</div>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
            <span className="text-sm text-green-600 dark:text-green-400 font-medium">
              +8.1% from last month
            </span>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {analyticsData.overview?.complianceScore}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Compliance Score</div>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <BarChart3 className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span className="text-sm text-red-600 dark:text-red-400 font-medium">
              -{analyticsData.overview?.errorRate}% error rate
            </span>
          </div>
        </Card>
      </div>

      {/* Trends Chart */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Performance Trends
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedMetric('invoices')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                selectedMetric === 'invoices'
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              Invoices
            </button>
            <button
              onClick={() => setSelectedMetric('users')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                selectedMetric === 'users'
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              Users
            </button>
            <button
              onClick={() => setSelectedMetric('compliance')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                selectedMetric === 'compliance'
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              Compliance
            </button>
          </div>
        </div>
        
        <Chart
          type="line"
          data={analyticsData.trends?.[selectedMetric] || []}
          xAxisKey="date"
          series={
            selectedMetric === 'invoices' ? [
              { key: 'value', name: 'Invoice Count', color: '#3B82F6' },
              { key: 'volume', name: 'Volume (₦M)', color: '#22C55E', yAxis: 'right' }
            ] :
            selectedMetric === 'users' ? [
              { key: 'active', name: 'Active Users', color: '#8B5CF6' },
              { key: 'new', name: 'New Users', color: '#F59E0B' }
            ] : [
              { key: 'ndpc', name: 'NDPC', color: '#0033A0' },
              { key: 'nitda', name: 'NITDA', color: '#00B5E2' },
              { key: 'iso27001', name: 'ISO 27001', color: '#22C55E' }
            ]
          }
          height={350}
        />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Analysis */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Sector Analysis
          </h3>
          <div className="space-y-4">
            {analyticsData.sectorAnalysis?.map((sector, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {sector.sector}
                    </span>
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      {sector.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${sector.percentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    <span>{formatCurrency(sector.value)}</span>
                    <span>{sector.count.toLocaleString()} invoices</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {analyticsData.recentActivity?.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`p-2 rounded-lg mt-0.5 ${
                  activity.type === 'invoice_processed' 
                    ? 'bg-blue-100 dark:bg-blue-900/20'
                    : activity.type === 'compliance_check'
                    ? 'bg-green-100 dark:bg-green-900/20'
                    : 'bg-purple-100 dark:bg-purple-900/20'
                }`}>
                  {activity.type === 'invoice_processed' && (
                    <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  )}
                  {activity.type === 'compliance_check' && (
                    <BarChart3 className="w-4 h-4 text-green-600 dark:text-green-400" />
                  )}
                  {activity.type === 'user_registration' && (
                    <Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">
                    {activity.description}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {activity.user} • {new Date(activity.timestamp).toLocaleString()}
                  </div>
                  {activity.value && (
                    <div className="text-xs text-primary-600 dark:text-primary-400 mt-1">
                      {formatCurrency(activity.value)} • {activity.count} invoices
                    </div>
                  )}
                  {activity.score && (
                    <div className="text-xs text-green-600 dark:text-green-400 mt-1">
                      Score: {activity.score}%
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Clients */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Top Clients
          </h3>
          <button className="text-primary-600 dark:text-primary-400 hover:underline text-sm">
            View All
          </button>
        </div>
        <Table
          columns={clientColumns}
          data={analyticsData.topClients || []}
          pagination={false}
          searchable={false}
        />
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;