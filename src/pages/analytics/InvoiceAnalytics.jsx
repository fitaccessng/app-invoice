import React, { useState, useEffect } from 'react';
import {
  FileText,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Filter,
  Search,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Building,
  User,
  CreditCard,
  Percent,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import Card from '../../components/Card';

const InvoiceAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  useEffect(() => {
    loadAnalytics();
  }, [dateRange]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAnalytics(generateAnalyticsData());
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateAnalyticsData = () => {
    // Calculate realistic financial metrics
    const totalInvoices = Math.floor(Math.random() * 500 + 200);
    const avgInvoiceValue = Math.floor(Math.random() * 5000 + 1000);
    const totalRevenue = totalInvoices * avgInvoiceValue;
    const paidInvoices = Math.floor(totalInvoices * 0.7);
    const pendingInvoices = Math.floor(totalInvoices * 0.2);
    const overdueInvoices = totalInvoices - paidInvoices - pendingInvoices;
    
    const paidRevenue = paidInvoices * avgInvoiceValue;
    const pendingRevenue = pendingInvoices * avgInvoiceValue;
    const overdueRevenue = overdueInvoices * avgInvoiceValue;

    return {
      summary: {
        totalInvoices,
        totalRevenue,
        paidInvoices,
        pendingInvoices,
        overdueInvoices,
        avgInvoiceValue,
        paidRevenue,
        pendingRevenue,
        overdueRevenue,
        collectionRate: ((paidInvoices / totalInvoices) * 100).toFixed(1),
        avgPaymentTime: Math.floor(Math.random() * 20 + 10), // days
        growthRate: (Math.random() * 20 - 5).toFixed(1) // -5% to 15%
      },
      byStatus: [
        { status: 'Paid', count: paidInvoices, amount: paidRevenue, color: 'green' },
        { status: 'Pending', count: pendingInvoices, amount: pendingRevenue, color: 'yellow' },
        { status: 'Overdue', count: overdueInvoices, amount: overdueRevenue, color: 'red' }
      ],
      topClients: Array.from({ length: 10 }, (_, i) => ({
        name: `Client ${String.fromCharCode(65 + i)}`,
        invoices: Math.floor(Math.random() * 50 + 10),
        revenue: Math.floor(Math.random() * 100000 + 20000),
        avgPaymentTime: Math.floor(Math.random() * 30 + 5)
      })).sort((a, b) => b.revenue - a.revenue),
      monthlyTrend: Array.from({ length: 12 }, (_, i) => {
        const month = new Date();
        month.setMonth(month.getMonth() - (11 - i));
        return {
          month: month.toLocaleDateString('en-US', { month: 'short' }),
          invoices: Math.floor(Math.random() * 100 + 50),
          revenue: Math.floor(Math.random() * 500000 + 100000)
        };
      }),
      byCategory: [
        { category: 'Products', count: Math.floor(totalInvoices * 0.4), amount: totalRevenue * 0.45 },
        { category: 'Services', count: Math.floor(totalInvoices * 0.35), amount: totalRevenue * 0.35 },
        { category: 'Consulting', count: Math.floor(totalInvoices * 0.15), amount: totalRevenue * 0.15 },
        { category: 'Other', count: Math.floor(totalInvoices * 0.1), amount: totalRevenue * 0.05 }
      ],
      paymentMethods: [
        { method: 'Bank Transfer', count: Math.floor(paidInvoices * 0.5), amount: paidRevenue * 0.6 },
        { method: 'Credit Card', count: Math.floor(paidInvoices * 0.3), amount: paidRevenue * 0.25 },
        { method: 'PayPal', count: Math.floor(paidInvoices * 0.15), amount: paidRevenue * 0.12 },
        { method: 'Other', count: Math.floor(paidInvoices * 0.05), amount: paidRevenue * 0.03 }
      ]
    };
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (loading || !analytics) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const { summary } = analytics;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Invoice Analytics
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Comprehensive financial insights and invoice performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-4">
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
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
            <Download className="w-5 h-5" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className={`flex items-center space-x-1 text-sm ${summary.growthRate > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {summary.growthRate > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{Math.abs(summary.growthRate)}%</span>
            </div>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Invoices</p>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
            {summary.totalInvoices.toLocaleString()}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Revenue</p>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
            {formatCurrency(summary.totalRevenue)}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Percent className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Collection Rate</p>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
            {summary.collectionRate}%
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">Avg Payment Time</p>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
            {summary.avgPaymentTime} days
          </p>
        </Card>
      </div>

      {/* Revenue Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Paid</h3>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">
            {formatCurrency(summary.paidRevenue)}
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
            {summary.paidInvoices} invoices • {((summary.paidInvoices / summary.totalInvoices) * 100).toFixed(0)}%
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Pending</h3>
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
            {formatCurrency(summary.pendingRevenue)}
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
            {summary.pendingInvoices} invoices • {((summary.pendingInvoices / summary.totalInvoices) * 100).toFixed(0)}%
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Overdue</h3>
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600 dark:text-red-400">
            {formatCurrency(summary.overdueRevenue)}
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
            {summary.overdueInvoices} invoices • {((summary.overdueInvoices / summary.totalInvoices) * 100).toFixed(0)}%
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Clients */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Top Clients</h3>
            <Building className="w-5 h-5 text-neutral-400" />
          </div>
          <div className="space-y-4">
            {analytics.topClients.slice(0, 5).map((client, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                      {index + 1}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-white">
                      {client.name}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {client.invoices} invoices
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                    {formatCurrency(client.revenue)}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {client.avgPaymentTime}d avg
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Invoice Categories */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">By Category</h3>
            <PieChart className="w-5 h-5 text-neutral-400" />
          </div>
          <div className="space-y-4">
            {analytics.byCategory.map((category, index) => {
              const percentage = ((category.count / summary.totalInvoices) * 100).toFixed(1);
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">
                      {category.category}
                    </span>
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      {percentage}% • {formatCurrency(category.amount)}
                    </span>
                  </div>
                  <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Monthly Trend */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Monthly Trend</h3>
          <BarChart3 className="w-5 h-5 text-neutral-400" />
        </div>
        <div className="overflow-x-auto">
          <div className="flex items-end space-x-4 h-64">
            {analytics.monthlyTrend.map((data, index) => {
              const maxRevenue = Math.max(...analytics.monthlyTrend.map(d => d.revenue));
              const height = (data.revenue / maxRevenue) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-primary-600 dark:bg-primary-500 rounded-t hover:bg-primary-700 transition-colors relative group" style={{ height: `${height}%` }}>
                    <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                      {formatCurrency(data.revenue)}
                      <br />
                      {data.invoices} invoices
                    </div>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
                    {data.month}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Payment Methods */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">Payment Methods</h3>
          <CreditCard className="w-5 h-5 text-neutral-400" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {analytics.paymentMethods.map((method, index) => (
            <div key={index} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                {method.method}
              </p>
              <p className="text-xl font-bold text-neutral-900 dark:text-white">
                {method.count}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                {formatCurrency(method.amount)}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default InvoiceAnalytics;
