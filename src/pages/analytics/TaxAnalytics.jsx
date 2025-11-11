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
  Area,
  ComposedChart
} from 'recharts';
import { 
  DollarSign,
  Percent,
  TrendingUp,
  TrendingDown,
  Building,
  MapPin,
  Users,
  Calculator,
  FileText,
  AlertCircle,
  CheckCircle,
  Download,
  RefreshCw,
  Filter,
  Calendar,
  Target,
  Activity,
  Layers,
  Globe
} from 'lucide-react';
import Card from '../../components/Card';

const TaxAnalytics = () => {
  const [taxData, setTaxData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [selectedTaxType, setSelectedTaxType] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  useEffect(() => {
    loadTaxData();
  }, [selectedTimeframe, selectedTaxType, selectedRegion]);

  const loadTaxData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 900));
      
      // Mock tax analytics data
      const mockTaxData = {
        summary: {
          totalTaxCollected: 187500000,
          vatCollected: 93750000,
          companyTaxCollected: 56250000,
          withholdingTaxCollected: 37500000,
          complianceRate: 96.8,
          totalTaxpayers: 15420,
          activeTaxpayers: 14890,
          pendingReturns: 234,
          overdueReturns: 89
        },
        monthlyTrends: [
          { 
            month: 'Jan', 
            vat: 14250000, 
            companyTax: 8500000, 
            withholdingTax: 3200000,
            totalCollection: 25950000,
            returns: 1250,
            compliance: 94.2
          },
          { 
            month: 'Feb', 
            vat: 15300000, 
            companyTax: 9100000, 
            withholdingTax: 3400000,
            totalCollection: 27800000,
            returns: 1340,
            compliance: 95.1
          },
          { 
            month: 'Mar', 
            vat: 16500000, 
            companyTax: 9800000, 
            withholdingTax: 3700000,
            totalCollection: 30000000,
            returns: 1450,
            compliance: 95.8
          },
          { 
            month: 'Apr', 
            vat: 17750000, 
            companyTax: 10600000, 
            withholdingTax: 3900000,
            totalCollection: 32250000,
            returns: 1520,
            compliance: 96.3
          },
          { 
            month: 'May', 
            vat: 18750000, 
            companyTax: 11200000, 
            withholdingTax: 4100000,
            totalCollection: 34050000,
            returns: 1580,
            compliance: 96.8
          }
        ],
        regionalBreakdown: [
          { region: 'Lagos', collection: 75000000, percentage: 40.0, taxpayers: 6168 },
          { region: 'Abuja', collection: 37500000, percentage: 20.0, taxpayers: 3084 },
          { region: 'Rivers', collection: 26250000, percentage: 14.0, taxpayers: 2159 },
          { region: 'Kano', collection: 18750000, percentage: 10.0, taxpayers: 1542 },
          { region: 'Ogun', collection: 13125000, percentage: 7.0, taxpayers: 1079 },
          { region: 'Others', collection: 16875000, percentage: 9.0, taxpayers: 1388 }
        ],
        complianceMetrics: {
          onTimeSubmissions: 89.2,
          accurateReturns: 94.5,
          penaltiesIssued: 156,
          appealsPending: 23,
          auditCompletion: 91.7,
          riskAssessmentScore: 88.5
        },
        taxTypeBreakdown: [
          { 
            type: 'VAT', 
            amount: 93750000, 
            percentage: 50.0, 
            growth: 12.5,
            returns: 8945,
            compliance: 97.2
          },
          { 
            type: 'Company Tax', 
            amount: 56250000, 
            percentage: 30.0, 
            growth: 8.3,
            returns: 3568,
            compliance: 95.8
          },
          { 
            type: 'Withholding Tax', 
            amount: 37500000, 
            percentage: 20.0, 
            growth: 15.7,
            returns: 2907,
            compliance: 96.9
          }
        ],
        forecastData: [
          { month: 'Jun', predicted: 36000000, confidence: 87 },
          { month: 'Jul', predicted: 37500000, confidence: 85 },
          { month: 'Aug', predicted: 39000000, confidence: 83 },
          { month: 'Sep', predicted: 40500000, confidence: 81 },
          { month: 'Oct', predicted: 42000000, confidence: 79 }
        ],
        top10Taxpayers: [
          { name: 'MTN Nigeria Ltd', amount: 12500000, compliance: 100 },
          { name: 'Dangote Group', amount: 11800000, compliance: 98 },
          { name: 'Access Bank Plc', amount: 9600000, compliance: 100 },
          { name: 'Guaranty Trust Bank', amount: 8900000, compliance: 97 },
          { name: 'Zenith Bank Plc', amount: 8200000, compliance: 100 },
          { name: 'First Bank Nigeria', amount: 7800000, compliance: 96 },
          { name: 'Nigerian Breweries', amount: 7500000, compliance: 99 },
          { name: 'Nestle Nigeria', amount: 7200000, compliance: 98 },
          { name: 'Unilever Nigeria', amount: 6900000, compliance: 100 },
          { name: 'Total Nigeria', amount: 6400000, compliance: 95 }
        ]
      };
      
      setTaxData(mockTaxData);
    } catch (error) {
      console.error('Failed to load tax analytics:', error);
      // Set fallback data
      setTaxData({
        summary: { totalTaxCollected: 0, complianceRate: 0, totalTaxpayers: 0 },
        monthlyTrends: [],
        regionalBreakdown: [],
        complianceMetrics: {},
        taxTypeBreakdown: [],
        forecastData: [],
        top10Taxpayers: []
      });
    } finally {
      setLoading(false);
    }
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

  const getTaxTypeColor = (taxType) => {
    const colors = {
      vat: '#3B82F6',
      wht: '#10B981',
      educationTax: '#F59E0B',
      stateLevies: '#EF4444'
    };
    return colors[taxType] || '#6B7280';
  };

  const getComplianceColor = (compliance) => {
    if (compliance >= 95) return 'text-green-600 dark:text-green-400';
    if (compliance >= 90) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const CHART_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Calculator className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading tax analytics...</span>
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
            Tax Revenue Analytics
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Comprehensive deduction analytics and tax collection insights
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
            value={selectedTaxType}
            onChange={(e) => setSelectedTaxType(e.target.value)}
          >
            <option value="all">All Tax Types</option>
            <option value="vat">VAT Only</option>
            <option value="wht">WHT Only</option>
            <option value="educationTax">Education Tax Only</option>
            <option value="stateLevies">State Levies Only</option>
          </select>
          
          <select
            className="input-primary"
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
          >
            <option value="all">All Regions</option>
            <option value="lagos">Lagos</option>
            <option value="abuja">Abuja</option>
            <option value="kano">Kano</option>
            <option value="portHarcourt">Port Harcourt</option>
          </select>
          
          <button 
            onClick={loadTaxData}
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

      {/* Tax Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatCurrency(taxData.overview.totalTaxComputed)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Total Tax Revenue
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400">
                Average Rate: {taxData.overview.avgTaxRate}%
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Percent className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatCurrency(taxData.overview.vatCollected)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                VAT Collected (7.5%)
              </div>
              <div className="text-xs text-green-600 dark:text-green-400">
                {((taxData.overview.vatCollected / taxData.overview.totalTaxComputed) * 100).toFixed(1)}% of total
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatCurrency(taxData.overview.whtCollected)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                WHT Collected
              </div>
              <div className="text-xs text-yellow-600 dark:text-yellow-400">
                Multiple rates applied
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {taxData.overview.complianceRate}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Compliance Rate
              </div>
              <div className="text-xs text-purple-600 dark:text-purple-400">
                Across all tax types
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Tax Breakdown Analysis */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Tax Type Breakdown & Performance
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {Object.entries(taxData.taxBreakdown).map(([taxType, data]) => (
            <div key={taxType} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100 uppercase">
                  {taxType === 'educationTax' ? 'Education Tax' : taxType === 'stateLevies' ? 'State Levies' : taxType.toUpperCase()}
                </h4>
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getTaxTypeColor(taxType) }}
                />
              </div>
              
              <div className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-3">
                {formatCurrency(data.amount)}
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Rate:</span>
                  <span className="font-medium">{data.rate || data.averageRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Transactions:</span>
                  <span className="font-medium">{formatNumber(data.transactions)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Exemptions:</span>
                  <span className="font-medium text-orange-600">{data.exemptions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Compliance:</span>
                  <span className={`font-medium ${getComplianceColor(data.compliance)}`}>
                    {data.compliance}%
                  </span>
                </div>
              </div>
              
              <div className="mt-3 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                <div 
                  className="h-full rounded-full transition-all duration-300"
                  style={{ 
                    width: `${data.compliance}%`,
                    backgroundColor: getTaxTypeColor(taxType)
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Tax Revenue Trends */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={taxData.trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis yAxisId="left" tickFormatter={(value) => formatCurrency(value)} />
              <YAxis yAxisId="right" orientation="right" tickFormatter={(value) => formatCurrency(value)} />
              <Tooltip 
                formatter={(value, name) => [
                  formatCurrency(value), 
                  name === 'totalTax' ? 'Total Tax' :
                  name === 'vat' ? 'VAT' :
                  name === 'wht' ? 'WHT' :
                  name === 'educationTax' ? 'Education Tax' :
                  name === 'stateLevies' ? 'State Levies' : name
                ]}
              />
              <Area yAxisId="left" type="monotone" dataKey="totalTax" fill="#3B82F6" fillOpacity={0.3} stroke="#3B82F6" strokeWidth={3} />
              <Line yAxisId="right" type="monotone" dataKey="vat" stroke="#10B981" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="wht" stroke="#F59E0B" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="educationTax" stroke="#EF4444" strokeWidth={2} />
              <Line yAxisId="right" type="monotone" dataKey="stateLevies" stroke="#8B5CF6" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Geographic Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Tax Revenue by Region
          </h3>
          
          <div className="h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={Object.entries(taxData.geographicDistribution).map(([region, data]) => ({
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
                  {Object.entries(taxData.geographicDistribution).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [formatCurrency(value), 'Tax Revenue']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-2">
            {Object.entries(taxData.geographicDistribution).map(([region, data], index) => (
              <div key={region} className="flex items-center justify-between p-2 bg-neutral-50 dark:bg-neutral-800 rounded">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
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
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Industry Analysis
          </h3>
          
          <div className="space-y-4">
            {Object.entries(taxData.industryAnalysis).map(([industry, data]) => (
              <div key={industry} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-neutral-900 dark:text-neutral-100 capitalize">
                    {industry}
                  </h4>
                  <div className="text-lg font-bold text-blue-600">
                    {formatCurrency(data.amount)}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Tax Rate:</span>
                    <span className="font-medium">{data.taxRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Compliance:</span>
                    <span className={`font-medium ${getComplianceColor(data.compliance)}`}>
                      {data.compliance}%
                    </span>
                  </div>
                </div>
                
                <div className="mt-2 bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      data.compliance >= 95 ? 'bg-green-500' : 
                      data.compliance >= 90 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${data.compliance}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Tax Performance Metrics */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Tax Collection Performance Metrics
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h4 className="font-medium text-blue-900 dark:text-blue-100">Collection Efficiency</h4>
            </div>
            
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-2">
              94.7%
            </div>
            
            <div className="text-sm text-blue-700 dark:text-blue-300">
              Average collection rate across all tax types
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-green-600" />
              <h4 className="font-medium text-green-900 dark:text-green-100">Revenue Growth</h4>
            </div>
            
            <div className="text-2xl font-bold text-green-900 dark:text-green-100 mb-2">
              +18.3%
            </div>
            
            <div className="text-sm text-green-700 dark:text-green-300">
              Year-over-year revenue increase
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-5 h-5 text-purple-600" />
              <h4 className="font-medium text-purple-900 dark:text-purple-100">Processing Speed</h4>
            </div>
            
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100 mb-2">
              2.4s
            </div>
            
            <div className="text-sm text-purple-700 dark:text-purple-300">
              Average tax computation time
            </div>
          </div>
        </div>
      </Card>

      {/* Tax Exemptions and Special Cases */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Tax Exemptions & Special Cases
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">Exemption Summary</h4>
            <div className="space-y-3">
              {Object.entries(taxData.taxBreakdown).map(([taxType, data]) => (
                <div key={taxType} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <div>
                    <div className="font-medium text-neutral-900 dark:text-neutral-100 capitalize">
                      {taxType === 'educationTax' ? 'Education Tax' : taxType === 'stateLevies' ? 'State Levies' : taxType.toUpperCase()}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {data.exemptions} exemptions granted
                    </div>
                  </div>
                  <div className="text-lg font-bold text-orange-600">
                    {data.exemptions}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">Compliance Status</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={Object.entries(taxData.taxBreakdown).map(([taxType, data]) => ({
                  name: taxType === 'educationTax' ? 'Education Tax' : 
                        taxType === 'stateLevies' ? 'State Levies' : 
                        taxType.toUpperCase(),
                  compliance: data.compliance,
                  target: 95
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip formatter={(value, name) => [`${value}%`, name === 'compliance' ? 'Current Compliance' : 'Target']} />
                  <Bar dataKey="compliance" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="target" fill="#E5E7EB" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TaxAnalytics;