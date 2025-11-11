import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Eye,
  Settings,
  Bell,
  Wifi,
  WifiOff,
  Server,
  Database,
  Globe,
  Smartphone,
  Monitor,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  AlertCircle
} from 'lucide-react';
import Card from '../../components/Card';

const SecurityMonitoring = () => {
  const [monitoringData, setMonitoringData] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    loadMonitoringData();
    
    // Set up auto-refresh for real-time monitoring
    let interval;
    if (autoRefresh) {
      interval = setInterval(loadMonitoringData, 30000); // Refresh every 30 seconds
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh, selectedTimeframe]);

  const loadMonitoringData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 850));
      
      // Use mock data for frontend-only functionality
      setMonitoringData(generateMockMonitoringData());
      setAlerts(generateMockAlerts());
    } catch (error) {
      console.error('Failed to load monitoring data:', error);
      // Fallback to mock data
      setMonitoringData(generateMockMonitoringData());
      setAlerts(generateMockAlerts());
    } finally {
      setLoading(false);
    }
  };

  const generateMockMonitoringData = () => {
    const now = new Date();
    const timeframes = {
      '1h': 60,
      '24h': 24 * 60,
      '7d': 7 * 24 * 60,
      '30d': 30 * 24 * 60
    };
    
    const minutes = timeframes[selectedTimeframe];
    
    return {
      overview: {
        systemHealth: 98.7,
        activeThreats: 3,
        blockedAttacks: 127,
        lastIncident: new Date(now.getTime() - 6 * 60 * 60 * 1000), // 6 hours ago
        uptime: 99.94,
        responseTime: 145, // milliseconds
        totalEvents: 45234,
        criticalEvents: 12
      },
      systemStatus: {
        webApplication: { status: 'healthy', responseTime: 120, uptime: 99.98 },
        apiGateway: { status: 'healthy', responseTime: 85, uptime: 99.95 },
        database: { status: 'warning', responseTime: 250, uptime: 99.87 },
        mobileApp: { status: 'healthy', responseTime: 180, uptime: 99.99 },
        networkFirewall: { status: 'healthy', responseTime: 45, uptime: 100 },
        loadBalancer: { status: 'healthy', responseTime: 25, uptime: 99.99 },
        backupSystems: { status: 'healthy', responseTime: 300, uptime: 99.92 },
        monitoring: { status: 'healthy', responseTime: 55, uptime: 100 }
      },
      threatMetrics: {
        malwareDetections: 8,
        phishingAttempts: 15,
        bruteForceAttacks: 23,
        sqlInjectionAttempts: 4,
        xssAttempts: 12,
        ddosAttempts: 2,
        dataExfiltrationAttempts: 1,
        insiderThreats: 0
      },
      networkTraffic: {
        inbound: Array.from({ length: 24 }, (_, i) => ({
          hour: i,
          normal: Math.random() * 1000 + 500,
          suspicious: Math.random() * 50,
          blocked: Math.random() * 20
        })),
        outbound: Array.from({ length: 24 }, (_, i) => ({
          hour: i,
          normal: Math.random() * 800 + 400,
          suspicious: Math.random() * 30,
          blocked: Math.random() * 10
        })),
        protocols: {
          https: 78.5,
          http: 12.3,
          ftp: 3.2,
          ssh: 2.8,
          other: 3.2
        }
      },
      securityMetrics: {
        authenticationsSuccess: 2847,
        authenticationsFailed: 156,
        mfaChallenges: 892,
        mfaSuccessRate: 96.8,
        sessionTimeouts: 234,
        privilegedAccess: 67,
        dataClassification: {
          confidential: 45.2,
          internal: 32.8,
          public: 22.0
        }
      },
      performanceMetrics: Array.from({ length: minutes / (selectedTimeframe === '30d' ? 1440 : selectedTimeframe === '7d' ? 60 : 1) }, (_, i) => {
        const timestamp = new Date(now.getTime() - (minutes - i) * 60 * 1000);
        return {
          timestamp: timestamp.toISOString(),
          cpu: Math.random() * 40 + 30,
          memory: Math.random() * 30 + 50,
          network: Math.random() * 50 + 25,
          threats: Math.floor(Math.random() * 5),
          events: Math.floor(Math.random() * 100) + 50
        };
      }),
      geographicData: [
        { country: 'Nigeria', requests: 78.5, threats: 2.1 },
        { country: 'Ghana', requests: 8.3, threats: 0.8 },
        { country: 'South Africa', requests: 5.2, threats: 0.3 },
        { country: 'Kenya', requests: 3.8, threats: 0.5 },
        { country: 'Unknown', requests: 2.1, threats: 5.8 },
        { country: 'Other', requests: 2.1, threats: 0.5 }
      ],
      topThreats: [
        { 
          type: 'Brute Force Attack',
          count: 23,
          severity: 'high',
          trend: '+15%',
          lastSeen: new Date(now.getTime() - 2 * 60 * 60 * 1000)
        },
        {
          type: 'Phishing Attempt',
          count: 15,
          severity: 'medium',
          trend: '-8%',
          lastSeen: new Date(now.getTime() - 4 * 60 * 60 * 1000)
        },
        {
          type: 'XSS Attempt',
          count: 12,
          severity: 'medium',
          trend: '+5%',
          lastSeen: new Date(now.getTime() - 1 * 60 * 60 * 1000)
        },
        {
          type: 'Malware Detection',
          count: 8,
          severity: 'high',
          trend: '-12%',
          lastSeen: new Date(now.getTime() - 3 * 60 * 60 * 1000)
        },
        {
          type: 'SQL Injection',
          count: 4,
          severity: 'critical',
          trend: '+25%',
          lastSeen: new Date(now.getTime() - 30 * 60 * 1000)
        }
      ]
    };
  };

  const generateMockAlerts = () => {
    const alertTypes = [
      'Failed Login Attempt',
      'Unusual API Activity',
      'High Memory Usage',
      'Network Anomaly',
      'Database Connection Error',
      'Security Policy Violation',
      'Malware Detection',
      'DDoS Attempt'
    ];
    
    const severities = ['critical', 'high', 'medium', 'low', 'info'];
    
    return Array.from({ length: 15 }, (_, i) => ({
      id: `ALT-${String(i + 1).padStart(4, '0')}`,
      type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
      severity: severities[Math.floor(Math.random() * severities.length)],
      timestamp: new Date(Date.now() - Math.random() * 4 * 60 * 60 * 1000), // Within last 4 hours
      description: 'Detailed alert description with context and affected systems information.',
      source: ['Web App', 'API Gateway', 'Database', 'Mobile App', 'Network'][Math.floor(Math.random() * 5)],
      status: ['active', 'investigating', 'resolved'][Math.floor(Math.random() * 3)],
      affectedSystems: Math.floor(Math.random() * 3) + 1,
      autoResolved: Math.random() > 0.7
    }));
  };

  const getSystemStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'text-green-600 dark:text-green-400';
      case 'warning':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'critical':
        return 'text-red-600 dark:text-red-400';
      case 'maintenance':
        return 'text-blue-600 dark:text-blue-400';
      default:
        return 'text-neutral-600 dark:text-neutral-400';
    }
  };

  const getSystemStatusIcon = (status) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />;
      case 'maintenance':
        return <Settings className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      default:
        return <Activity className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />;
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
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'info':
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diffMs = now - new Date(date);
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return new Date(date).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading security monitoring...</span>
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
            Security Monitoring
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Real-time security monitoring and threat detection
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            className="input-primary"
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`btn-secondary flex items-center gap-2 ${autoRefresh ? 'bg-green-50 border-green-200 text-green-700' : ''}`}
          >
            {autoRefresh ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
            Auto Refresh
          </button>
          
          <button 
            onClick={loadMonitoringData}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {alerts.filter(alert => alert.severity === 'critical').length > 0 && (
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-red-800 dark:text-red-200">
                Critical Security Alerts
              </h4>
              <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                {alerts.filter(alert => alert.severity === 'critical').length} critical security events detected and require immediate attention.
              </p>
              <button className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium mt-2">
                View Critical Alerts →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {monitoringData.overview.systemHealth}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                System Health
              </div>
              <div className="text-xs text-green-600 dark:text-green-400">
                {monitoringData.overview.uptime}% uptime
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {monitoringData.overview.activeThreats}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Active Threats
              </div>
              <div className="text-xs text-red-600 dark:text-red-400">
                {monitoringData.overview.blockedAttacks} blocked today
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {monitoringData.overview.responseTime}ms
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Avg Response Time
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400">
                {monitoringData.overview.totalEvents.toLocaleString()} events processed
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
              <Bell className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {monitoringData.overview.criticalEvents}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Critical Events
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Last: {formatTimeAgo(monitoringData.overview.lastIncident)}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Monitoring Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Status */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              System Status
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(monitoringData.systemStatus).map(([system, data]) => (
                <div key={system} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    {system === 'webApplication' && <Globe className="w-5 h-5 text-neutral-600" />}
                    {system === 'apiGateway' && <Server className="w-5 h-5 text-neutral-600" />}
                    {system === 'database' && <Database className="w-5 h-5 text-neutral-600" />}
                    {system === 'mobileApp' && <Smartphone className="w-5 h-5 text-neutral-600" />}
                    {system === 'networkFirewall' && <Shield className="w-5 h-5 text-neutral-600" />}
                    {system === 'loadBalancer' && <Activity className="w-5 h-5 text-neutral-600" />}
                    {system === 'backupSystems' && <Server className="w-5 h-5 text-neutral-600" />}
                    {system === 'monitoring' && <Monitor className="w-5 h-5 text-neutral-600" />}
                    
                    <div>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100 capitalize">
                        {system.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">
                        {data.responseTime}ms • {data.uptime}% uptime
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {getSystemStatusIcon(data.status)}
                    <span className={`text-sm font-medium ${getSystemStatusColor(data.status)}`}>
                      {data.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Real-time Alerts */}
        <div>
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Live Alerts
              </h3>
              <Bell className="w-5 h-5 text-neutral-400" />
            </div>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {alerts.slice(0, 8).map((alert) => (
                <div key={alert.id} className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">
                      {alert.type}
                    </h4>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </span>
                  </div>
                  
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mb-2">
                    {alert.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                    <span>{alert.source}</span>
                    <span>{formatTimeAgo(alert.timestamp)}</span>
                  </div>
                  
                  {alert.autoResolved && (
                    <div className="text-xs text-green-600 dark:text-green-400 mt-1">
                      Auto-resolved
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Threat Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Threats */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Top Threats ({selectedTimeframe})
          </h3>
          
          <div className="space-y-4">
            {monitoringData.topThreats.map((threat, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${threat.severity === 'critical' ? 'bg-red-100' : threat.severity === 'high' ? 'bg-orange-100' : 'bg-yellow-100'}`}>
                    <span className="text-sm font-bold">{index + 1}</span>
                  </div>
                  <div>
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {threat.type}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      Last seen: {formatTimeAgo(threat.lastSeen)}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-bold text-neutral-900 dark:text-neutral-100">
                    {threat.count}
                  </div>
                  <div className={`text-sm ${threat.trend.startsWith('+') ? 'text-red-600' : 'text-green-600'}`}>
                    {threat.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Threat Categories */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Threat Categories
          </h3>
          
          <div className="space-y-3">
            {Object.entries(monitoringData.threatMetrics).map(([category, count]) => (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm text-neutral-700 dark:text-neutral-300 capitalize">
                    {category.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </div>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Charts Placeholder */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Security Performance Trends
          </h3>
          <div className="flex gap-2">
            <button className="btn-secondary text-sm">
              <PieChart className="w-4 h-4" />
            </button>
            <button className="btn-secondary text-sm">
              <BarChart3 className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {monitoringData.securityMetrics.authenticationsSuccess.toLocaleString()}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Successful Logins
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {monitoringData.securityMetrics.authenticationsFailed}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Failed Logins
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {monitoringData.securityMetrics.mfaSuccessRate}%
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              MFA Success Rate
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {monitoringData.securityMetrics.privilegedAccess}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-400">
              Privileged Access
            </div>
          </div>
        </div>
        
        {/* Chart placeholder */}
        <div className="h-64 bg-neutral-50 dark:bg-neutral-800 rounded-lg flex items-center justify-center">
          <div className="text-neutral-500 dark:text-neutral-400">
            <BarChart3 className="w-8 h-8 mx-auto mb-2" />
            <span className="text-sm">Security performance charts would render here</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SecurityMonitoring;