import React, { useState, useEffect } from 'react';
import { 
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp,
  Users,
  FileText,
  DollarSign,
  Activity,
  Calendar,
  Clock,
  Target,
  AlertCircle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Download,
  Settings,
  Filter,
  Eye,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Map,
  Layers,
  Zap,
  Shield,
  Globe,
  Building,
  Percent,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';
import Card from '../../components/Card';

const Analytics = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [selectedView, setSelectedView] = useState('overview');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadAnalyticsData();
  }, [selectedTimeframe]);

  const loadAnalyticsData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock analytics data
      const mockAnalyticsData = {
        platform: {
          totalInvoices: 24580,
          totalValue: 1250000000,
          activeUsers: 3456,
          systemUptime: 99.97,
          growthMetrics: {
            invoiceGrowth: 12.5,
            userGrowth: 8.3,
            revenueGrowth: 15.2
          },
          monthlyTrends: [
            { month: 'Jan', invoices: 1800, value: 95000000, users: 3100 },
            { month: 'Feb', invoices: 1950, value: 102000000, users: 3200 },
            { month: 'Mar', invoices: 2100, value: 110000000, users: 3300 },
            { month: 'Apr', invoices: 2250, value: 118000000, users: 3400 },
            { month: 'May', invoices: 2400, value: 125000000, users: 3456 }
          ]
        },
        compliance: {
          ndpaCompliance: 92,
          nitdaCompliance: 88,
          iso27001: 85,
          auditScore: 94,
          riskAssessment: 'low',
          lastAudit: '2024-11-01',
          frameworks: [
            { name: 'NDPA', score: 92, status: 'compliant', lastCheck: '2024-11-15' },
            { name: 'NITDA', score: 88, status: 'compliant', lastCheck: '2024-11-14' },
            { name: 'ISO 27001', score: 85, status: 'compliant', lastCheck: '2024-11-13' }
          ]
        },
        tax: {
          totalTaxCollected: 187500000,
          vatRate: 7.5,
          complianceRate: 96.8,
          pendingReturns: 234,
          monthlyCollection: [
            { month: 'Jan', vat: 14250000, company: 8500000, withholding: 3200000 },
            { month: 'Feb', vat: 15300000, company: 9100000, withholding: 3400000 },
            { month: 'Mar', vat: 16500000, company: 9800000, withholding: 3700000 },
            { month: 'Apr', vat: 17750000, company: 10600000, withholding: 3900000 },
            { month: 'May', vat: 18750000, company: 11200000, withholding: 4100000 }
          ]
        },
        userActivity: {
          dailyActiveUsers: 1245,
          weeklyActiveUsers: 2890,
          monthlyActiveUsers: 3456,
          peakHours: '10:00-14:00',
          averageSessionDuration: '00:24:35',
          heatmapData: [
            { hour: '08:00', users: 156, activity: 'low' },
            { hour: '09:00', users: 234, activity: 'medium' },
            { hour: '10:00', users: 456, activity: 'high' },
            { hour: '11:00', users: 523, activity: 'high' },
            { hour: '12:00', users: 489, activity: 'high' },
            { hour: '13:00', users: 467, activity: 'high' },
            { hour: '14:00', users: 423, activity: 'high' },
            { hour: '15:00', users: 345, activity: 'medium' },
            { hour: '16:00', users: 278, activity: 'medium' },
            { hour: '17:00', users: 189, activity: 'low' }
          ]
        },
        predictive: {
          forecastAccuracy: 94.5,
          predictedGrowth: 18.5,
          riskFactors: ['compliance', 'market_volatility'],
          recommendations: [
            'Increase server capacity by 25% for Q1 2025',
            'Implement advanced fraud detection algorithms',
            'Enhance mobile app performance'
          ],
          trends: [
            { metric: 'Invoice Volume', prediction: 'increase', confidence: 87 },
            { metric: 'User Adoption', prediction: 'steady', confidence: 92 },
            { metric: 'System Load', prediction: 'increase', confidence: 89 }
          ]
        }
      };
      
      setAnalyticsData(mockAnalyticsData);
    } catch (error) {
      console.error('Failed to load analytics data:', error);
      // Set fallback data
      setAnalyticsData({
        platform: { totalInvoices: 0, totalValue: 0, activeUsers: 0, systemUptime: 0 },
        compliance: { ndpaCompliance: 0, nitdaCompliance: 0, iso27001: 0 },
        tax: { totalTaxCollected: 0, vatRate: 7.5, complianceRate: 0 },
        userActivity: { dailyActiveUsers: 0, weeklyActiveUsers: 0, monthlyActiveUsers: 0 },
        predictive: { forecastAccuracy: 0, predictedGrowth: 0, riskFactors: [], recommendations: [] }
      });
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    setRefreshing(true);
    await loadAnalyticsData();
    setRefreshing(false);
  };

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

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toLocaleString();
  };

  const getTrendIcon = (value) => {
    if (value > 0) return <ArrowUp className="w-4 h-4 text-green-600" />;
    if (value < 0) return <ArrowDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-neutral-600" />;
  };

  const getTrendColor = (value) => {
    if (value > 0) return 'text-green-600 dark:text-green-400';
    if (value < 0) return 'text-red-600 dark:text-red-400';
    return 'text-neutral-600 dark:text-neutral-400';
  };

  const COLORS = {
    primary: '#3B82F6',
    secondary: '#10B981',
    tertiary: '#F59E0B',
    quaternary: '#EF4444',
    neutral: '#6B7280'
  };

  const CHART_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading analytics data...</span>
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
            Analytics & Insights Dashboard
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Comprehensive platform metrics, compliance readiness, and predictive analytics
          </p>
        </div>
        
        <div className="flex gap-3">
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
          
          <select
            className="input-primary"
            value={selectedView}
            onChange={(e) => setSelectedView(e.target.value)}
          >
            <option value="overview">Overview</option>
            <option value="platform">Platform Metrics</option>
            <option value="compliance">Compliance Analytics</option>
            <option value="tax">Tax Analytics</option>
            <option value="users">User Activity</option>
            <option value="predictive">Predictive Insights</option>
          </select>
          
          <button 
            onClick={refreshData}
            disabled={refreshing}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Platform Overview Metrics */}
      {(selectedView === 'overview' || selectedView === 'platform') && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {formatNumber(analyticsData.platform.overview.activeUsers)}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    Active Users
                  </div>
                  <div className={`text-xs flex items-center gap-1 ${getTrendColor(analyticsData.platform.overview.growthRate)}`}>
                    {getTrendIcon(analyticsData.platform.overview.growthRate)}
                    +{analyticsData.platform.overview.growthRate}% growth
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {formatNumber(analyticsData.platform.overview.totalInvoices)}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    Total Invoices
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400">
                    Processing: {analyticsData.platform.overview.avgResponseTime}ms avg
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {formatCurrency(analyticsData.platform.overview.totalTransactionValue)}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    Transaction Value
                  </div>
                  <div className="text-xs text-yellow-600 dark:text-yellow-400">
                    Tax Revenue: {formatCurrency(analyticsData.tax.overview.totalTaxComputed)}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {analyticsData.platform.overview.systemUptime}%
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    System Uptime
                  </div>
                  <div className="text-xs text-purple-600 dark:text-purple-400">
                    Error Rate: {analyticsData.platform.overview.errorRate}%
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Platform Trends Chart */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Platform Activity Trends
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData.platform.trends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'transactions' ? formatCurrency(value) : formatNumber(value),
                      name === 'users' ? 'Users' : name === 'invoices' ? 'Invoices' : 'Transactions'
                    ]}
                  />
                  <Area type="monotone" dataKey="users" stackId="1" stroke={COLORS.primary} fill={COLORS.primary} fillOpacity={0.6} />
                  <Area type="monotone" dataKey="invoices" stackId="1" stroke={COLORS.secondary} fill={COLORS.secondary} fillOpacity={0.6} />
                  <Area type="monotone" dataKey="transactions" stackId="1" stroke={COLORS.tertiary} fill={COLORS.tertiary} fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </>
      )}

      {/* Compliance Analytics */}
      {(selectedView === 'overview' || selectedView === 'compliance') && (
        <>
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Compliance Readiness Overview
              </h3>
              <div className="text-2xl font-bold text-green-600">
                {analyticsData.compliance.overview.overallScore}%
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(analyticsData.compliance.frameworks).map(([framework, data]) => (
                <div key={framework} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 uppercase">
                      {framework}
                    </h4>
                    <div className={`text-lg font-bold ${data.score >= 90 ? 'text-green-600' : data.score >= 75 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {data.score}%
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Compliant:</span>
                      <span className="font-medium">{data.compliantItems}/{data.totalItems}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Critical Gaps:</span>
                      <span className={`font-medium ${data.criticalGaps > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {data.criticalGaps}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Trend:</span>
                      <span className={`font-medium flex items-center gap-1 ${getTrendColor(data.improvementTrend)}`}>
                        {getTrendIcon(data.improvementTrend)}
                        {data.improvementTrend}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-3 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${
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

          {/* Risk Assessment */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Risk Assessment Dashboard
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'High Risk', value: analyticsData.compliance.riskAssessment.highRisk, color: '#EF4444' },
                        { name: 'Medium Risk', value: analyticsData.compliance.riskAssessment.mediumRisk, color: '#F59E0B' },
                        { name: 'Low Risk', value: analyticsData.compliance.riskAssessment.lowRisk, color: '#10B981' },
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {[
                        { name: 'High Risk', value: analyticsData.compliance.riskAssessment.highRisk, color: '#EF4444' },
                        { name: 'Medium Risk', value: analyticsData.compliance.riskAssessment.mediumRisk, color: '#F59E0B' },
                        { name: 'Low Risk', value: analyticsData.compliance.riskAssessment.lowRisk, color: '#10B981' },
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{analyticsData.compliance.riskAssessment.highRisk}</div>
                    <div className="text-sm text-red-700 dark:text-red-300">High Risk Issues</div>
                  </div>
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{analyticsData.compliance.riskAssessment.mediumRisk}</div>
                    <div className="text-sm text-yellow-700 dark:text-yellow-300">Medium Risk Issues</div>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{analyticsData.compliance.riskAssessment.mitigatedRisks}</div>
                    <div className="text-sm text-green-700 dark:text-green-300">Mitigated Risks</div>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{analyticsData.compliance.riskAssessment.emergingRisks}</div>
                    <div className="text-sm text-blue-700 dark:text-blue-300">Emerging Risks</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </>
      )}

      {/* Tax Analytics */}
      {(selectedView === 'overview' || selectedView === 'tax') && (
        <>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Tax Revenue Analytics
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {Object.entries(analyticsData.tax.taxBreakdown).map(([taxType, data]) => (
                <div key={taxType} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 uppercase">
                      {taxType}
                    </h4>
                    <Percent className="w-4 h-4 text-neutral-600" />
                  </div>
                  
                  <div className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                    {formatCurrency(data.amount)}
                  </div>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Rate:</span>
                      <span className="font-medium">{data.rate || data.averageRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Transactions:</span>
                      <span className="font-medium">{formatNumber(data.transactions)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Compliance:</span>
                      <span className={`font-medium ${data.compliance >= 95 ? 'text-green-600' : data.compliance >= 90 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {data.compliance}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData.tax.trends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis tickFormatter={(value) => formatCurrency(value)} />
                  <Tooltip formatter={(value, name) => [formatCurrency(value), name.toUpperCase()]} />
                  <Line type="monotone" dataKey="totalTax" stroke={COLORS.primary} strokeWidth={3} name="Total Tax" />
                  <Line type="monotone" dataKey="vat" stroke={COLORS.secondary} strokeWidth={2} name="VAT" />
                  <Line type="monotone" dataKey="wht" stroke={COLORS.tertiary} strokeWidth={2} name="WHT" />
                  <Line type="monotone" dataKey="educationTax" stroke={COLORS.quaternary} strokeWidth={2} name="Education Tax" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Geographic Distribution */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Geographic Tax Distribution
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={Object.entries(analyticsData.tax.geographicDistribution).map(([region, data]) => ({
                        name: region.charAt(0).toUpperCase() + region.slice(1),
                        value: data.amount,
                        percentage: data.percentage
                      }))}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percentage }) => `${name}: ${percentage}%`}
                    >
                      {Object.entries(analyticsData.tax.geographicDistribution).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [formatCurrency(value), 'Tax Revenue']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-3">
                {Object.entries(analyticsData.tax.geographicDistribution).map(([region, data], index) => (
                  <div key={region} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}
                      />
                      <span className="font-medium text-neutral-900 dark:text-neutral-100 capitalize">
                        {region}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-neutral-900 dark:text-neutral-100">
                        {formatCurrency(data.amount)}
                      </div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">
                        {data.percentage}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </>
      )}

      {/* User Activity Heatmap */}
      {(selectedView === 'overview' || selectedView === 'users') && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            User Activity Heatmap & Insights
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">Activity Patterns</h4>
              <div className="space-y-3">
                {Object.entries(analyticsData.userActivity.activityPatterns).map(([activity, data]) => (
                  <div key={activity} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                    <div>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100 capitalize">
                        {activity.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">
                        Peak: {data.peak}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-blue-600">{formatNumber(data.volume)}</div>
                      <div className="text-xs text-neutral-600 dark:text-neutral-400">daily avg</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">Key Insights</h4>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-sm text-blue-700 dark:text-blue-300">Most Active Period</div>
                  <div className="font-bold text-blue-900 dark:text-blue-100">
                    {analyticsData.userActivity.insights.mostActiveDay} at {analyticsData.userActivity.insights.mostActiveHour}
                  </div>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-sm text-green-700 dark:text-green-300">Weekday vs Weekend</div>
                  <div className="font-bold text-green-900 dark:text-green-100">
                    {analyticsData.userActivity.insights.weekdayVsWeekendRatio}:1 ratio
                  </div>
                </div>
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="text-sm text-purple-700 dark:text-purple-300">Least Active Period</div>
                  <div className="font-bold text-purple-900 dark:text-purple-100">
                    {analyticsData.userActivity.insights.leastActiveDay} at {analyticsData.userActivity.insights.leastActiveHour}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Predictive Analytics */}
      {(selectedView === 'overview' || selectedView === 'predictive') && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Predictive Analytics & Forecasting
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Revenue Forecasting */}
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium text-blue-900 dark:text-blue-100">Revenue Forecast</h4>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-blue-700 dark:text-blue-300">Next Month</div>
                  <div className="text-xl font-bold text-blue-900 dark:text-blue-100">
                    {formatCurrency(analyticsData.predictive.revenueForecasting.nextMonth.predicted)}
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-400">
                    Confidence: {analyticsData.predictive.revenueForecasting.nextMonth.confidence}%
                  </div>
                </div>
                <div>
                  <div className="text-sm text-blue-700 dark:text-blue-300">Next Quarter</div>
                  <div className="text-lg font-bold text-blue-900 dark:text-blue-100">
                    {formatCurrency(analyticsData.predictive.revenueForecasting.nextQuarter.predicted)}
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-400">
                    Confidence: {analyticsData.predictive.revenueForecasting.nextQuarter.confidence}%
                  </div>
                </div>
              </div>
            </div>

            {/* User Growth Prediction */}
            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-green-600" />
                <h4 className="font-medium text-green-900 dark:text-green-100">User Growth</h4>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-green-700 dark:text-green-300">Next Month</div>
                  <div className="text-xl font-bold text-green-900 dark:text-green-100">
                    +{formatNumber(analyticsData.predictive.userGrowthPrediction.nextMonth.netGrowth)}
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400">
                    Churn: {analyticsData.predictive.userGrowthPrediction.nextMonth.churnRate}%
                  </div>
                </div>
                <div>
                  <div className="text-sm text-green-700 dark:text-green-300">Next Quarter</div>
                  <div className="text-lg font-bold text-green-900 dark:text-green-100">
                    +{formatNumber(analyticsData.predictive.userGrowthPrediction.nextQuarter.netGrowth)}
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400">
                    Churn: {analyticsData.predictive.userGrowthPrediction.nextQuarter.churnRate}%
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Predictions */}
            <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <h4 className="font-medium text-red-900 dark:text-red-100">Risk Prediction</h4>
              </div>
              
              <div className="space-y-3">
                {Object.entries(analyticsData.predictive.riskPrediction).map(([riskType, data]) => (
                  <div key={riskType}>
                    <div className="text-sm text-red-700 dark:text-red-300 capitalize">
                      {riskType.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-red-900 dark:text-red-100">
                        {data.score}/10
                      </div>
                      <div className={`text-xs px-2 py-1 rounded-full ${
                        data.trend === 'decreasing' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300' :
                        data.trend === 'increasing' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-300' :
                        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-300'
                      }`}>
                        {data.trend}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Analytics;