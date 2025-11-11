import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Calendar,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Users,
  Building,
  Hash
} from 'lucide-react';
import Card from '../../components/Card';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

const InvoiceAnalytics = () => {
  const [dateRange, setDateRange] = useState('30days');
  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    loadAnalytics();
  }, [dateRange]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAnalytics(generateMockAnalytics());
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockAnalytics = () => {
    const now = new Date();
    const daysBack = dateRange === '7days' ? 7 : dateRange === '30days' ? 30 : dateRange === '90days' ? 90 : 365;
    
    // Generate daily data
    const dailyData = Array.from({ length: daysBack }, (_, i) => {
      const date = new Date(now.getTime() - (daysBack - i - 1) * 24 * 60 * 60 * 1000);
      return {
        date: date.toISOString().split('T')[0],
        displayDate: date.toLocaleDateString('en-NG', { month: 'short', day: 'numeric' }),
        invoices: Math.floor(Math.random() * 50) + 10,
        value: Math.floor(Math.random() * 5000000) + 500000,
        validated: Math.floor(Math.random() * 40) + 5,
        submitted: Math.floor(Math.random() * 35) + 3,
        rejected: Math.floor(Math.random() * 5),
      };
    });

    // Status distribution
    const statusData = [
      { name: 'Submitted', value: 245, color: '#10B981' },
      { name: 'Validated', value: 156, color: '#3B82F6' },
      { name: 'Draft', value: 89, color: '#F59E0B' },
      { name: 'Rejected', value: 23, color: '#EF4444' },
      { name: 'Cancelled', value: 12, color: '#6B7280' },
    ];

    // Top suppliers
    const topSuppliers = [
      { name: 'Acme Corp Ltd', invoices: 89, value: 12500000, growth: 15.2 },
      { name: 'TechFlow Nigeria', invoices: 67, value: 9800000, growth: -3.1 },
      { name: 'Lagos Supplies', invoices: 54, value: 7600000, growth: 8.7 },
      { name: 'Delta Industries', invoices: 43, value: 6200000, growth: 22.4 },
      { name: 'Metro Trading', invoices: 38, value: 5100000, growth: -1.2 },
    ];

    // Top buyers
    const topBuyers = [
      { name: 'Federal Ministry of Health', invoices: 78, value: 15200000, compliance: 96.2 },
      { name: 'Lagos State Govt', invoices: 65, value: 11800000, compliance: 94.5 },
      { name: 'Dangote Group', invoices: 52, value: 9600000, compliance: 98.1 },
      { name: 'MTN Nigeria', invoices: 41, value: 7800000, compliance: 91.3 },
      { name: 'Access Bank', invoices: 35, value: 6400000, compliance: 89.7 },
    ];

    // Compliance metrics
    const complianceData = Array.from({ length: 12 }, (_, i) => {
      const month = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
      return {
        month: month.toLocaleDateString('en-NG', { month: 'short' }),
        compliance: Math.random() * 20 + 80, // 80-100%
        validationRate: Math.random() * 15 + 85, // 85-100%
        submissionRate: Math.random() * 10 + 90, // 90-100%
      };
    });

    const totals = dailyData.reduce((acc, day) => ({
      invoices: acc.invoices + day.invoices,
      value: acc.value + day.value,
      validated: acc.validated + day.validated,
      submitted: acc.submitted + day.submitted,
      rejected: acc.rejected + day.rejected,
    }), { invoices: 0, value: 0, validated: 0, submitted: 0, rejected: 0 });

    const previousPeriodTotals = {
      invoices: totals.invoices * (0.8 + Math.random() * 0.4),
      value: totals.value * (0.8 + Math.random() * 0.4),
      validated: totals.validated * (0.8 + Math.random() * 0.4),
      submitted: totals.submitted * (0.8 + Math.random() * 0.4),
    };

    return {
      dailyData,
      statusData,
      topSuppliers,
      topBuyers,
      complianceData,
      totals,
      previousPeriodTotals,
      averageInvoiceValue: totals.value / totals.invoices,
      validationRate: (totals.validated / totals.invoices) * 100,
      submissionRate: (totals.submitted / totals.invoices) * 100,
      rejectionRate: (totals.rejected / totals.invoices) * 100,
    };
  };

  const calculateGrowth = (current, previous) => {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-NG').format(num);
  };

  const formatPercentage = (num) => {
    return `${num.toFixed(1)}%`;
  };

  if (loading || !analytics) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading analytics...</span>
        </div>
      </div>
    );
  }

  const invoiceGrowth = calculateGrowth(analytics.totals.invoices, analytics.previousPeriodTotals.invoices);
  const valueGrowth = calculateGrowth(analytics.totals.value, analytics.previousPeriodTotals.value);
  const validationGrowth = calculateGrowth(analytics.totals.validated, analytics.previousPeriodTotals.validated);
  const submissionGrowth = calculateGrowth(analytics.totals.submitted, analytics.previousPeriodTotals.submitted);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Invoice Analytics
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Comprehensive insights into your e-invoice performance
          </p>
        </div>
        
        <div className="flex gap-3">
          <select
            className="input-primary"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="1year">Last Year</option>
          </select>
          
          <button className="btn-secondary flex items-center gap-2">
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
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                Total Invoices
              </p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatNumber(analytics.totals.invoices)}
              </p>
              <div className={`flex items-center gap-1 mt-2 text-sm ${
                invoiceGrowth >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {invoiceGrowth >= 0 ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {formatPercentage(Math.abs(invoiceGrowth))} from last period
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                Total Value
              </p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatCurrency(analytics.totals.value).replace('NGN', '₦')}
              </p>
              <div className={`flex items-center gap-1 mt-2 text-sm ${
                valueGrowth >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {valueGrowth >= 0 ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {formatPercentage(Math.abs(valueGrowth))} from last period
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                Validation Rate
              </p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatPercentage(analytics.validationRate)}
              </p>
              <div className={`flex items-center gap-1 mt-2 text-sm ${
                validationGrowth >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {validationGrowth >= 0 ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {formatPercentage(Math.abs(validationGrowth))} from last period
              </div>
            </div>
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                Submission Rate
              </p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatPercentage(analytics.submissionRate)}
              </p>
              <div className={`flex items-center gap-1 mt-2 text-sm ${
                submissionGrowth >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {submissionGrowth >= 0 ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {formatPercentage(Math.abs(submissionGrowth))} from last period
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Invoice Volume Trend */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Invoice Volume Trend
            </h3>
            <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                Invoices
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                Validated
              </div>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analytics.dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="displayDate" 
                stroke="#6b7280" 
                fontSize={12}
                tickLine={false}
              />
              <YAxis stroke="#6b7280" fontSize={12} tickLine={false} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#f9fafb',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '14px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="invoices" 
                stackId="1"
                stroke="#3b82f6" 
                fill="#3b82f6" 
                fillOpacity={0.6}
              />
              <Area 
                type="monotone" 
                dataKey="validated" 
                stackId="2"
                stroke="#10b981" 
                fill="#10b981" 
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Status Distribution */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Invoice Status Distribution
            </h3>
          </div>
          
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {analytics.statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-4 grid grid-cols-2 gap-4">
            {analytics.statusData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  {item.name}: {item.value}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Compliance Trends */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Compliance Trends (Monthly)
          </h3>
          <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              Overall Compliance
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              Validation Rate
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              Submission Rate
            </div>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={analytics.complianceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="month" 
              stroke="#6b7280" 
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#6b7280" 
              fontSize={12} 
              tickLine={false}
              domain={[70, 100]}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#f9fafb',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px'
              }}
              formatter={(value) => [`${value.toFixed(1)}%`, '']}
            />
            <Line 
              type="monotone" 
              dataKey="compliance" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="validationRate" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="submissionRate" 
              stroke="#8b5cf6" 
              strokeWidth={2}
              dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Suppliers */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Top Suppliers by Volume
            </h3>
            <button className="text-sm text-primary-600 hover:text-primary-700">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {analytics.topSuppliers.map((supplier, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                    <Building className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {supplier.name}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {supplier.invoices} invoices • {formatCurrency(supplier.value).replace('NGN', '₦')}
                    </div>
                  </div>
                </div>
                <div className={`text-sm font-medium ${
                  supplier.growth >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {supplier.growth >= 0 ? '+' : ''}{supplier.growth.toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Buyers */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Top Buyers by Value
            </h3>
            <button className="text-sm text-primary-600 hover:text-primary-700">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {analytics.topBuyers.map((buyer, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {buyer.name}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {buyer.invoices} invoices • {formatCurrency(buyer.value).replace('NGN', '₦')}
                    </div>
                  </div>
                </div>
                <div className="text-sm font-medium text-blue-600">
                  {buyer.compliance.toFixed(1)}% compliant
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Summary Insights */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Key Insights
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Strong Performance
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Invoice validation rate is above 90%, indicating good data quality and compliance adherence.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0">
              <BarChart3 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Volume Growth
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Invoice volume has increased by {formatPercentage(Math.abs(invoiceGrowth))} compared to the previous period.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
                Rejection Rate
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Current rejection rate is {formatPercentage(analytics.rejectionRate)}. Focus on improving data quality.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default InvoiceAnalytics;