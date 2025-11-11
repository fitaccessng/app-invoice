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
  Cell,
  ScatterChart,
  Scatter
} from 'recharts';
import { 
  Users,
  Activity,
  Clock,
  MousePointer,
  Eye,
  Calendar,
  TrendingUp,
  TrendingDown,
  Monitor,
  Smartphone,
  Tablet,
  MapPin,
  Globe,
  RefreshCw,
  Download,
  Filter,
  Target,
  Zap,
  BarChart3
} from 'lucide-react';
import Card from '../../components/Card';

const UserAnalytics = () => {
  const [userActivityData, setUserActivityData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState('activity');
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [heatmapView, setHeatmapView] = useState('daily');

  useEffect(() => {
    loadUserActivityData();
  }, [selectedMetric, selectedTimeframe]);

  const loadUserActivityData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1100));
      
      // Mock user activity data
      const mockUserActivityData = {
        userActivity: {
          dailyActiveUsers: 1245,
          weeklyActiveUsers: 2890,
          monthlyActiveUsers: 3456,
          totalUsers: 15420,
          newUsersToday: 23,
          newUsersThisWeek: 156,
          newUsersThisMonth: 678,
          averageSessionDuration: 1465, // seconds
          bounceRate: 12.5,
          peakHours: '10:00-14:00',
          heatmapData: [
            { day: 'Mon', '08:00': 45, '09:00': 67, '10:00': 89, '11:00': 95, '12:00': 92, '13:00': 88, '14:00': 85, '15:00': 72, '16:00': 58, '17:00': 42 },
            { day: 'Tue', '08:00': 52, '09:00': 74, '10:00': 96, '11:00': 98, '12:00': 94, '13:00': 91, '14:00': 87, '15:00': 75, '16:00': 61, '17:00': 45 },
            { day: 'Wed', '08:00': 48, '09:00': 71, '10:00': 93, '11:00': 100, '12:00': 97, '13:00': 94, '14:00': 90, '15:00': 78, '16:00': 64, '17:00': 48 },
            { day: 'Thu', '08:00': 51, '09:00': 73, '10:00': 95, '11:00': 99, '12:00': 96, '13:00': 93, '14:00': 89, '15:00': 76, '16:00': 62, '17:00': 46 },
            { day: 'Fri', '08:00': 54, '09:00': 76, '10:00': 98, '11:00': 102, '12:00': 99, '13:00': 96, '14:00': 92, '15:00': 79, '16:00': 65, '17:00': 49 },
            { day: 'Sat', '08:00': 25, '09:00': 38, '10:00': 52, '11:00': 58, '12:00': 61, '13:00': 59, '14:00': 55, '15:00': 48, '16:00': 41, '17:00': 32 },
            { day: 'Sun', '08:00': 22, '09:00': 34, '10:00': 47, '11:00': 53, '12:00': 56, '13:00': 54, '14:00': 50, '15:00': 43, '16:00': 36, '17:00': 28 }
          ],
          userTypes: [
            { type: 'Individual', count: 8645, percentage: 56.1, growth: 8.2 },
            { type: 'Business', count: 5234, percentage: 33.9, growth: 12.5 },
            { type: 'Government', count: 987, percentage: 6.4, growth: 15.3 },
            { type: 'NGO', count: 554, percentage: 3.6, growth: 6.8 }
          ],
          userStatus: [
            { status: 'Active', count: 14890, percentage: 96.6, color: '#10B981' },
            { status: 'Inactive', count: 342, percentage: 2.2, color: '#F59E0B' },
            { status: 'Suspended', count: 156, percentage: 1.0, color: '#EF4444' },
            { status: 'Pending', count: 32, percentage: 0.2, color: '#6B7280' }
          ],
          geographicDistribution: [
            { region: 'Lagos', users: 6168, percentage: 40.0, growth: 12.5 },
            { region: 'Abuja', users: 3084, percentage: 20.0, growth: 15.2 },
            { region: 'Rivers', users: 2159, percentage: 14.0, growth: 8.7 },
            { region: 'Kano', users: 1542, percentage: 10.0, growth: 6.3 },
            { region: 'Ogun', users: 1079, percentage: 7.0, growth: 11.8 },
            { region: 'Others', users: 1388, percentage: 9.0, growth: 9.4 }
          ],
          deviceBreakdown: [
            { device: 'Desktop', users: 8652, percentage: 56.1, sessions: 45670 },
            { device: 'Mobile', users: 5234, percentage: 33.9, sessions: 28940 },
            { device: 'Tablet', users: 1534, percentage: 9.9, sessions: 8760 }
          ],
          featureUsage: [
            { feature: 'Invoice Creation', usage: 89.5, users: 13801 },
            { feature: 'Tax Calculation', usage: 76.3, users: 11765 },
            { feature: 'Report Generation', usage: 64.2, users: 9899 },
            { feature: 'Dashboard Analytics', usage: 58.7, users: 9051 },
            { feature: 'Compliance Check', usage: 45.3, users: 6985 },
            { feature: 'API Integration', usage: 23.1, users: 3562 }
          ]
        },
        platformMetrics: {
          totalInvoices: 24580,
          totalValue: 1250000000,
          averageInvoiceValue: 50853,
          systemUptime: 99.97,
          apiCallsToday: 156789,
          errorRate: 0.03,
          responseTime: 245,
          throughput: 1250
        }
      };
      
      setUserActivityData(mockUserActivityData);
    } catch (error) {
      console.error('Failed to load user activity data:', error);
      // Set fallback data
      setUserActivityData({
        userActivity: {
          dailyActiveUsers: 0,
          weeklyActiveUsers: 0,
          monthlyActiveUsers: 0,
          totalUsers: 0,
          heatmapData: [],
          userTypes: [],
          userStatus: [],
          geographicDistribution: [],
          deviceBreakdown: [],
          featureUsage: []
        },
        platformMetrics: {
          totalInvoices: 0,
          totalValue: 0,
          systemUptime: 0
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toLocaleString();
  };

  const getActivityColor = (activity) => {
    if (activity >= 80) return '#EF4444'; // High activity - red
    if (activity >= 60) return '#F59E0B'; // Medium-high - orange
    if (activity >= 40) return '#10B981'; // Medium - green
    if (activity >= 20) return '#3B82F6'; // Low-medium - blue
    return '#6B7280'; // Low activity - gray
  };

  const generateHeatmapData = () => {
    if (!userActivityData) return [];
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const hours = Array.from({ length: 24 }, (_, i) => i);
    
    return days.map(day => 
      hours.map(hour => ({
        day,
        hour,
        activity: Math.floor(Math.random() * 100),
        users: Math.floor(Math.random() * 500) + 100
      }))
    ).flat();
  };

  const generateUserBehaviorData = () => {
    return Array.from({ length: 24 }, (_, hour) => ({
      hour: `${hour}:00`,
      login: Math.floor(Math.random() * 300) + 50,
      invoiceCreation: Math.floor(Math.random() * 150) + 20,
      taxComputation: Math.floor(Math.random() * 100) + 10,
      reporting: Math.floor(Math.random() * 80) + 5,
      totalActivity: Math.floor(Math.random() * 500) + 100
    }));
  };

  const generateDeviceData = () => {
    return [
      { name: 'Desktop', value: 6234, percentage: 62.3, color: '#3B82F6' },
      { name: 'Mobile', value: 2567, percentage: 25.7, color: '#10B981' },
      { name: 'Tablet', value: 1199, percentage: 12.0, color: '#F59E0B' }
    ];
  };

  const generateLocationData = () => {
    return [
      { location: 'Lagos', users: 3456, sessions: 12456, avgDuration: '8.5m' },
      { location: 'Abuja', users: 2890, sessions: 9234, avgDuration: '7.2m' },
      { location: 'Kano', users: 1234, sessions: 4567, avgDuration: '6.8m' },
      { location: 'Port Harcourt', users: 1567, sessions: 5678, avgDuration: '7.9m' },
      { location: 'Ibadan', users: 987, sessions: 3456, avgDuration: '6.1m' },
      { location: 'Others', users: 2198, sessions: 7823, avgDuration: '6.9m' }
    ];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading user activity analytics...</span>
        </div>
      </div>
    );
  }

  const heatmapData = generateHeatmapData();
  const userBehaviorData = generateUserBehaviorData();
  const deviceData = generateDeviceData();
  const locationData = generateLocationData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            User Activity Analytics
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            User behavior patterns, activity heatmaps, and engagement insights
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
          </select>
          
          <select
            className="input-primary"
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
          >
            <option value="activity">Activity Level</option>
            <option value="users">User Count</option>
            <option value="sessions">Session Duration</option>
            <option value="actions">User Actions</option>
          </select>
          
          <select
            className="input-primary"
            value={heatmapView}
            onChange={(e) => setHeatmapView(e.target.value)}
          >
            <option value="daily">Daily View</option>
            <option value="hourly">Hourly View</option>
            <option value="weekly">Weekly View</option>
          </select>
          
          <button 
            onClick={loadUserActivityData}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Key Activity Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatNumber(userActivityData.platformMetrics.overview.activeUsers)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Active Users
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400">
                Peak: {userActivityData.userActivity.insights.mostActiveHour}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatNumber(userActivityData.userActivity.activityPatterns.login.volume)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Daily Logins
              </div>
              <div className="text-xs text-green-600 dark:text-green-400">
                Peak: {userActivityData.userActivity.activityPatterns.login.peak}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                7.2m
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Avg Session Duration
              </div>
              <div className="text-xs text-yellow-600 dark:text-yellow-400">
                Most Active: {userActivityData.userActivity.insights.mostActiveDay}
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {userActivityData.userActivity.insights.weekdayVsWeekendRatio}:1
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Weekday vs Weekend
              </div>
              <div className="text-xs text-purple-600 dark:text-purple-400">
                Higher weekday activity
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Activity Heatmap */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          User Activity Heatmap
        </h3>
        
        <div className="mb-4">
          <div className="grid grid-cols-7 gap-1 text-xs text-center text-neutral-600 dark:text-neutral-400 mb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} className="font-medium">{day}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} className="space-y-1">
                {Array.from({ length: 24 }, (_, hour) => {
                  const activity = Math.floor(Math.random() * 100);
                  return (
                    <div
                      key={`${day}-${hour}`}
                      className="w-full h-3 rounded-sm cursor-pointer transition-all duration-200 hover:scale-110"
                      style={{ 
                        backgroundColor: getActivityColor(activity),
                        opacity: activity / 100
                      }}
                      title={`${day} ${hour}:00 - Activity: ${activity}%`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-between mt-4 text-xs text-neutral-600 dark:text-neutral-400">
            <span>Less Active</span>
            <div className="flex items-center gap-1">
              {[0, 20, 40, 60, 80, 100].map(level => (
                <div
                  key={level}
                  className="w-3 h-3 rounded-sm"
                  style={{ 
                    backgroundColor: getActivityColor(level),
                    opacity: level / 100 || 0.1
                  }}
                />
              ))}
            </div>
            <span>More Active</span>
          </div>
        </div>
      </Card>

      {/* User Behavior Patterns */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Hourly User Behavior Patterns
        </h3>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={userBehaviorData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="login" stroke="#3B82F6" strokeWidth={2} name="Logins" />
              <Line type="monotone" dataKey="invoiceCreation" stroke="#10B981" strokeWidth={2} name="Invoice Creation" />
              <Line type="monotone" dataKey="taxComputation" stroke="#F59E0B" strokeWidth={2} name="Tax Computation" />
              <Line type="monotone" dataKey="reporting" stroke="#EF4444" strokeWidth={2} name="Reporting" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Device & Location Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Usage */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Device Usage Distribution
          </h3>
          
          <div className="space-y-4">
            {deviceData.map((device) => (
              <div key={device.name} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex items-center gap-3">
                  {device.name === 'Desktop' && <Monitor className="w-5 h-5 text-blue-600" />}
                  {device.name === 'Mobile' && <Smartphone className="w-5 h-5 text-green-600" />}
                  {device.name === 'Tablet' && <Tablet className="w-5 h-5 text-yellow-600" />}
                  <div>
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {device.name}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {formatNumber(device.value)} users
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-24 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                    <div 
                      className="h-full rounded-full transition-all duration-300"
                      style={{ 
                        width: `${device.percentage}%`,
                        backgroundColor: device.color
                      }}
                    />
                  </div>
                  <div className="font-bold text-neutral-900 dark:text-neutral-100 min-w-[3rem] text-right">
                    {device.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Geographic Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Geographic User Distribution
          </h3>
          
          <div className="space-y-3">
            {locationData.map((location) => (
              <div key={location.location} className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-neutral-900 dark:text-neutral-100">
                      {location.location}
                    </span>
                  </div>
                  <div className="text-lg font-bold text-blue-600">
                    {formatNumber(location.users)}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Sessions:</span>
                    <span className="font-medium">{formatNumber(location.sessions)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Avg Duration:</span>
                    <span className="font-medium">{location.avgDuration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Activity Insights */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Key Activity Insights
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(userActivityData.userActivity.activityPatterns).map(([activity, data]) => (
            <div key={activity} className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                {activity === 'login' && <Users className="w-5 h-5 text-blue-600" />}
                {activity === 'invoiceCreation' && <FileText className="w-5 h-5 text-blue-600" />}
                {activity === 'taxComputation' && <Calculator className="w-5 h-5 text-blue-600" />}
                {activity === 'reporting' && <BarChart3 className="w-5 h-5 text-blue-600" />}
                <h4 className="font-medium text-blue-900 dark:text-blue-100 capitalize">
                  {activity.replace(/([A-Z])/g, ' $1').trim()}
                </h4>
              </div>
              
              <div className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-1">
                {formatNumber(data.volume)}
              </div>
              
              <div className="text-sm text-blue-700 dark:text-blue-300 mb-2">
                Daily average
              </div>
              
              <div className="text-xs text-blue-600 dark:text-blue-400">
                Peak time: {data.peak}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* User Engagement Trends */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          User Engagement Trends
        </h3>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={userActivityData.platformMetrics.trends.slice(-7)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Active Users" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* User Segmentation */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          User Segmentation Analysis
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">By User Type</h4>
            <div className="space-y-2">
              {Object.entries(userActivityData.platformMetrics.userSegmentation.byType).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between p-2 bg-neutral-50 dark:bg-neutral-800 rounded">
                  <span className="capitalize text-neutral-900 dark:text-neutral-100">{type}</span>
                  <span className="font-bold text-blue-600">{formatNumber(count)}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">By Status</h4>
            <div className="space-y-2">
              {Object.entries(userActivityData.platformMetrics.userSegmentation.byStatus).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between p-2 bg-neutral-50 dark:bg-neutral-800 rounded">
                  <span className="capitalize text-neutral-900 dark:text-neutral-100">{status}</span>
                  <span className={`font-bold ${
                    status === 'active' ? 'text-green-600' :
                    status === 'inactive' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {formatNumber(count)}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">By Region</h4>
            <div className="space-y-2">
              {Object.entries(userActivityData.platformMetrics.userSegmentation.byRegion).map(([region, count]) => (
                <div key={region} className="flex items-center justify-between p-2 bg-neutral-50 dark:bg-neutral-800 rounded">
                  <span className="capitalize text-neutral-900 dark:text-neutral-100">{region}</span>
                  <span className="font-bold text-purple-600">{formatNumber(count)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default UserAnalytics;