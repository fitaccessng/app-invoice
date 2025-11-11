import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  TrendingUp,
  FileText,
  Shield,
  Settings,
  Users,
  BarChart3,
  ExternalLink,
  Upload,
  Search,
  DollarSign,
  Bell,
  Download
} from 'lucide-react';
import Card from '../components/Card';
import Chart from '../components/Chart';
import Table from '../components/Table';
import NotificationBanner from '../components/NotificationBanner';

const Dashboard = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [user] = useState({
    name: 'John Doe',
    role: 'admin',
    email: 'john.doe@company.com'
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API loading
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock data instead of API calls
      const mockAnalyticsData = {
        overview: {
          totalValue: 1250000000,
          totalInvoices: 24580,
          growthRate: 12.5,
          activeClients: 1847
        },
        trends: [
          { date: '2024-10-01', invoices: 820, value: 42.5, errors: 12 },
          { date: '2024-10-02', invoices: 756, value: 38.2, errors: 8 },
          { date: '2024-10-03', invoices: 892, value: 45.8, errors: 15 },
          { date: '2024-10-04', invoices: 934, value: 48.1, errors: 11 },
          { date: '2024-10-05', invoices: 1024, value: 52.3, errors: 9 },
          { date: '2024-10-06', invoices: 967, value: 49.7, errors: 7 },
          { date: '2024-10-07', invoices: 1156, value: 59.2, errors: 13 }
        ]
      };

      const mockComplianceData = {
        frameworks: {
          ndpa: { name: 'NDPA', score: 92, issues: 2 },
          nitda: { name: 'NITDA', score: 88, issues: 4 },
          iso27001: { name: 'ISO 27001', score: 85, issues: 6 }
        }
      };

      const mockInvoicesData = [
        {
          id: 'INV-2024-001',
          supplierName: 'Tech Solutions Ltd',
          buyerName: 'Government Agency',
          totalAmount: 2500000,
          uploadDate: '2024-11-07T10:30:00Z',
          validationDate: '2024-11-07T10:35:00Z',
          status: 'validated'
        },
        {
          id: 'INV-2024-002',
          supplierName: 'Construction Co',
          buyerName: 'Ministry of Works',
          totalAmount: 8750000,
          uploadDate: '2024-11-07T09:15:00Z',
          validationDate: '2024-11-07T09:20:00Z',
          status: 'validated'
        },
        {
          id: 'INV-2024-003',
          supplierName: 'Supply Chain Ltd',
          buyerName: 'Education Ministry',
          totalAmount: 1200000,
          uploadDate: '2024-11-07T08:45:00Z',
          validationDate: null,
          status: 'pending'
        },
        {
          id: 'INV-2024-004',
          supplierName: 'Medical Supplies Inc',
          buyerName: 'Health Ministry',
          totalAmount: 4300000,
          uploadDate: '2024-11-06T16:20:00Z',
          validationDate: '2024-11-06T16:25:00Z',
          status: 'validated'
        },
        {
          id: 'INV-2024-005',
          supplierName: 'IT Services Group',
          buyerName: 'Federal Agency',
          totalAmount: 950000,
          uploadDate: '2024-11-06T14:10:00Z',
          validationDate: null,
          status: 'rejected'
        }
      ];

      // Process and combine the data
      const processedData = {
        kpis: calculateKPIs(mockAnalyticsData, mockComplianceData, mockInvoicesData),
        analytics: mockAnalyticsData,
        compliance: mockComplianceData,
        recentInvoices: mockInvoicesData.slice(0, 5),
        trends: mockAnalyticsData.trends,
        alerts: generateSystemAlerts(mockComplianceData, mockAnalyticsData)
      };

      setDashboardData(processedData);
      setNotifications(processedData.alerts);
      
    } catch (err) {
      setError(`Failed to load dashboard data: ${err.message}`);
      console.error('Dashboard loading error:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateKPIs = (analytics, compliance, invoices) => {
    const totalValue = analytics.overview.totalValue;
    const totalInvoices = analytics.overview.totalInvoices;
    const avgComplianceScore = Object.values(compliance.frameworks)
      .reduce((sum, framework) => sum + framework.score, 0) / Object.keys(compliance.frameworks).length;
    
    const validatedRate = invoices.filter(inv => inv.status === 'validated').length / invoices.length * 100;
    const avgProcessingTime = calculateAverageProcessingTime(invoices);

    return [
      {
        title: 'Total Invoice Value',
        value: formatCurrency(totalValue),
        change: `+${analytics.overview.growthRate.toFixed(1)}%`,
        trend: analytics.overview.growthRate > 0 ? 'up' : 'down',
        icon: DollarSign,
        color: 'green',
        subtitle: `${totalInvoices.toLocaleString()} invoices processed`
      },
      {
        title: 'Validation Success Rate',
        value: `${validatedRate.toFixed(1)}%`,
        change: calculateValidationTrend(invoices),
        trend: validatedRate > 95 ? 'up' : 'down',
        icon: CheckCircle,
        color: validatedRate > 95 ? 'green' : validatedRate > 85 ? 'yellow' : 'red',
        subtitle: 'Last 30 days'
      },
      {
        title: 'Compliance Score',
        value: `${avgComplianceScore.toFixed(1)}%`,
        change: calculateComplianceTrend(compliance),
        trend: avgComplianceScore > 90 ? 'up' : 'down',
        icon: Shield,
        color: avgComplianceScore > 90 ? 'green' : avgComplianceScore > 80 ? 'yellow' : 'red',
        subtitle: 'Multi-framework average'
      },
      {
        title: 'Avg Processing Time',
        value: `${avgProcessingTime}min`,
        change: '-12%',
        trend: 'up',
        icon: Clock,
        color: avgProcessingTime < 5 ? 'green' : avgProcessingTime < 10 ? 'yellow' : 'red',
        subtitle: 'Upload to validation'
      },
      {
        title: 'Active Users',
        value: analytics.overview.activeClients.toString(),
        change: '+8%',
        trend: 'up',
        icon: Users,
        color: 'blue',
        subtitle: 'Monthly active organizations'
      },
      {
        title: 'System Uptime',
        value: '99.9%',
        change: '+0.1%',
        trend: 'up',
        icon: Activity,
        color: 'green',
        subtitle: 'Last 30 days'
      }
    ];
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

  const calculateAverageProcessingTime = (invoices) => {
    const processedInvoices = invoices.filter(inv => inv.validationDate && inv.uploadDate);
    if (processedInvoices.length === 0) return 0;

    const totalTime = processedInvoices.reduce((sum, inv) => {
      const uploadTime = new Date(inv.uploadDate);
      const validationTime = new Date(inv.validationDate);
      return sum + (validationTime - uploadTime);
    }, 0);

    return Math.round(totalTime / processedInvoices.length / (1000 * 60)); // Convert to minutes
  };

  const calculateValidationTrend = (invoices) => {
    // Compare current week vs previous week
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

    const currentWeek = invoices.filter(inv => new Date(inv.uploadDate) >= weekAgo);
    const previousWeek = invoices.filter(inv => {
      const date = new Date(inv.uploadDate);
      return date >= twoWeeksAgo && date < weekAgo;
    });

    const currentRate = currentWeek.filter(inv => inv.status === 'validated').length / currentWeek.length * 100;
    const previousRate = previousWeek.filter(inv => inv.status === 'validated').length / previousWeek.length * 100;

    const change = currentRate - previousRate;
    return `${change > 0 ? '+' : ''}${change.toFixed(1)}%`;
  };

  const calculateComplianceTrend = (compliance) => {
    // Mock trend calculation - in real implementation, this would compare with historical data
    const scores = Object.values(compliance.frameworks).map(f => f.score);
    const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    const mockPreviousScore = avgScore - (Math.random() * 4 - 2); // ±2% variation
    
    const change = avgScore - mockPreviousScore;
    return `${change > 0 ? '+' : ''}${change.toFixed(1)}%`;
  };

  const generateSystemAlerts = (compliance, analytics) => {
    const alerts = [];

    // Compliance alerts
    Object.values(compliance.frameworks).forEach(framework => {
      if (framework.score < 85) {
        alerts.push({
          id: `compliance_${framework.name.toLowerCase().replace(/\s+/g, '_')}`,
          type: 'warning',
          title: `${framework.name} Compliance Issue`,
          message: `Compliance score (${framework.score}%) below threshold. ${framework.issues} issues require attention.`
        });
      }
    });

    // Performance alerts
    if (analytics.overview.growthRate < -10) {
      alerts.push({
        id: 'performance_decline',
        type: 'error',
        title: 'Performance Decline Detected',
        message: `Invoice processing volume decreased by ${Math.abs(analytics.overview.growthRate).toFixed(1)}% this month.`
      });
    }

    // System alerts
    const errorRate = calculateErrorRate(analytics);
    if (errorRate > 5) {
      alerts.push({
        id: 'high_error_rate',
        type: 'warning',
        title: 'High Error Rate',
        message: `Current error rate (${errorRate.toFixed(1)}%) exceeds acceptable threshold.`
      });
    }

    return alerts;
  };

  const calculateErrorRate = (analytics) => {
    if (!analytics.trends || analytics.trends.length === 0) return 0;
    
    const latestData = analytics.trends[analytics.trends.length - 1];
    if (!latestData.invoices || latestData.invoices === 0) return 0;
    
    return (latestData.errors / latestData.invoices) * 100;
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getQuickActions = () => {
    const baseActions = [
      {
        title: 'Upload Invoice',
        description: 'Submit new invoices for validation',
        icon: Upload,
        href: '/invoices/upload',
        color: 'bg-blue-500'
      },
      {
        title: 'View Invoices',
        description: 'Manage all your invoices',
        icon: FileText,
        href: '/invoices/list',
        color: 'bg-indigo-500'
      },
      {
        title: 'Analytics',
        description: 'Invoice analytics and insights',
        icon: BarChart3,
        href: '/invoices/analytics',
        color: 'bg-green-500'
      },
      {
        title: 'Compliance',
        description: 'NDPA & NITDA compliance dashboard',
        icon: Shield,
        href: '/compliance/dashboard',
        color: 'bg-purple-500'
      }
    ];

    if (user?.role === 'admin') {
      baseActions.push(
        {
          title: 'Manage Users',
          description: 'User roles and permissions',
          icon: Users,
          href: '/admin/users',
          color: 'bg-orange-500'
        },
        {
          title: 'System Settings',
          description: 'Configure platform settings',
          icon: Settings,
          href: '/admin/settings',
          color: 'bg-gray-500'
        }
      );
    }

    if (user?.role === 'compliance_officer') {
      baseActions.push({
        title: 'Audit Trail',
        description: 'Monitor activities and compliance events',
        icon: Activity,
        href: '/compliance/audit-trail',
        color: 'bg-red-500'
      });
    }

    return baseActions;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
          <span className="text-red-800 dark:text-red-200">{error}</span>
        </div>
        <button 
          onClick={loadDashboardData}
          className="mt-2 btn-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!dashboardData) {
    return <div>No dashboard data available</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Welcome back, {user?.name || 'User'}
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Here's what's happening with your e-invoice compliance platform
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Search className="w-4 h-4" />
            Search
          </button>
          <button 
            className="btn-primary flex items-center gap-2"
            onClick={() => navigate('/invoices/upload')}
          >
            <FileText className="w-4 h-4" />
            New Invoice
          </button>
        </div>
      </div>

      {/* Notifications */}
      {notifications.map(notification => (
        <NotificationBanner
          key={notification.id}
          {...notification}
          onClose={() => removeNotification(notification.id)}
        />
      ))}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboardData.kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index} className="p-6" hover>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                    {kpi.title}
                  </p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                      {kpi.value}
                    </span>
                    <span className={`text-sm font-medium ${
                      kpi.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {kpi.change}
                    </span>
                  </div>
                  {kpi.subtitle && (
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {kpi.subtitle}
                    </p>
                  )}
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className={`w-3 h-3 ${
                      kpi.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`} />
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      vs last period
                    </span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${
                  kpi.color === 'green' ? 'bg-green-100 dark:bg-green-900/20' :
                  kpi.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/20' :
                  kpi.color === 'yellow' ? 'bg-yellow-100 dark:bg-yellow-900/20' :
                  kpi.color === 'red' ? 'bg-red-100 dark:bg-red-900/20' :
                  'bg-neutral-100 dark:bg-neutral-900/20'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    kpi.color === 'green' ? 'text-green-600 dark:text-green-400' :
                    kpi.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                    kpi.color === 'yellow' ? 'text-yellow-600 dark:text-yellow-400' :
                    kpi.color === 'red' ? 'text-red-600 dark:text-red-400' :
                    'text-neutral-600 dark:text-neutral-400'
                  }`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {getQuickActions().map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={() => navigate(action.href)}
                className="flex items-center gap-3 p-4 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors text-left"
              >
                <div className={`p-3 rounded-lg ${action.color}`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">
                    {action.title}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {action.description}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      
      
      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Recent Invoices
        </h3>
        <div className="space-y-3">
          {dashboardData.recentInvoices.map((invoice) => (
            <div key={invoice.id} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  invoice.status === 'validated' ? 'bg-green-500' :
                  invoice.status === 'pending' ? 'bg-yellow-500' :
                  'bg-red-500'
                }`} />
                <div>
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">
                    {invoice.id}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {invoice.supplierName} → {invoice.buyerName}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-neutral-900 dark:text-neutral-100">
                  ₦{invoice.totalAmount.toLocaleString()}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  {new Date(invoice.uploadDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

    
    </div>
  );
};

export default Dashboard;