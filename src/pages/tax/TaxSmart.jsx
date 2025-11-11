import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  AlertTriangle,
  Shield,
  TrendingUp,
  Target,
  Eye,
  Search,
  Filter,
  RefreshCw,
  Download,
  Settings,
  Zap,
  Activity,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  BarChart3,
  Users,
  DollarSign,
  Building,
  Percent
} from 'lucide-react';
import Card from '../../components/Card';

const TaxSmart = () => {
  const [fraudAnalytics, setFraudAnalytics] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [patterns, setPatterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [analysisRunning, setAnalysisRunning] = useState(false);

  useEffect(() => {
    loadFraudData();
  }, [selectedTimeframe]);

  const loadFraudData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1100));
      
      // Use mock data for frontend-only functionality
      setFraudAnalytics(generateMockFraudAnalytics());
      setAlerts(generateMockAlerts());
      setPatterns(generateMockPatterns());
    } catch (error) {
      console.error('Failed to load fraud detection data:', error);
      // Fallback to mock data
      setFraudAnalytics(generateMockFraudAnalytics());
      setAlerts(generateMockAlerts());
      setPatterns(generateMockPatterns());
    } finally {
      setLoading(false);
    }
  };

  const generateMockFraudAnalytics = () => {
    return {
      overview: {
        totalTransactions: 45234,
        flaggedTransactions: 127,
        confirmedFraud: 8,
        falsePositives: 15,
        potentialSavings: 25600000, // ₦25.6M
        accuracyRate: 94.2,
        riskScore: 6.8,
        trendsImprovement: 12.3
      },
      riskCategories: {
        underReporting: {
          count: 45,
          risk: 'high',
          savings: 15200000,
          description: 'Transactions with suspiciously low declared values'
        },
        duplicateInvoices: {
          count: 23,
          risk: 'medium',
          savings: 3400000,
          description: 'Potential duplicate invoice submissions'
        },
        vatInconsistency: {
          count: 31,
          risk: 'high',
          savings: 4800000,
          description: 'VAT calculations not matching standard rates'
        },
        whtEvasion: {
          count: 18,
          risk: 'medium',
          savings: 1600000,
          description: 'Missing or incorrect withholding tax deductions'
        },
        roundNumber: {
          count: 67,
          risk: 'low',
          savings: 800000,
          description: 'Suspiciously round number transactions'
        },
        timePatterns: {
          count: 12,
          risk: 'medium',
          savings: 600000,
          description: 'Unusual timing patterns in submissions'
        }
      },
      algorithms: {
        benfordsLaw: {
          name: "Benford's Law Analysis",
          description: 'Statistical analysis of first digit distribution',
          accuracy: 89.5,
          detections: 23,
          status: 'active',
          lastRun: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
        },
        mlAnomaly: {
          name: 'Machine Learning Anomaly Detection',
          description: 'AI-powered pattern recognition for unusual behavior',
          accuracy: 92.8,
          detections: 41,
          status: 'active',
          lastRun: new Date(Date.now() - 30 * 60 * 1000) // 30 minutes ago
        },
        networkAnalysis: {
          name: 'Network Relationship Analysis',
          description: 'Analysis of connections between entities',
          accuracy: 87.2,
          detections: 15,
          status: 'active',
          lastRun: new Date(Date.now() - 1 * 60 * 60 * 1000) // 1 hour ago
        },
        timeSeriesAnalysis: {
          name: 'Time Series Pattern Detection',
          description: 'Detection of unusual temporal patterns',
          accuracy: 85.4,
          detections: 8,
          status: 'active',
          lastRun: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
        }
      },
      trends: Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i));
        return {
          date: date.toISOString().split('T')[0],
          transactions: Math.floor(Math.random() * 2000) + 1000,
          flagged: Math.floor(Math.random() * 20) + 5,
          confirmed: Math.floor(Math.random() * 3),
          falsePositives: Math.floor(Math.random() * 2),
          riskScore: Math.random() * 3 + 5
        };
      }),
      topRiskyEntities: [
        {
          id: 'ENT-001',
          name: 'ABC Trading Ltd',
          riskScore: 8.7,
          flaggedTransactions: 12,
          totalTransactions: 145,
          potentialLoss: 4500000,
          lastActivity: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        },
        {
          id: 'ENT-002',
          name: 'XYZ Services Inc',
          riskScore: 7.9,
          flaggedTransactions: 8,
          totalTransactions: 89,
          potentialLoss: 2300000,
          lastActivity: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
        },
        {
          id: 'ENT-003',
          name: 'Global Import Export',
          riskScore: 7.4,
          flaggedTransactions: 15,
          totalTransactions: 234,
          potentialLoss: 6800000,
          lastActivity: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
        }
      ]
    };
  };

  const generateMockAlerts = () => {
    const alertTypes = [
      'Under-reporting detected',
      'Duplicate invoice pattern',
      'VAT calculation anomaly',
      'WHT evasion indicator',
      'Unusual transaction timing',
      'Benford\'s Law violation',
      'Network clustering anomaly'
    ];

    return Array.from({ length: 12 }, (_, i) => ({
      id: `FRA-${String(i + 1).padStart(4, '0')}`,
      type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
      severity: ['critical', 'high', 'medium', 'low'][Math.floor(Math.random() * 4)],
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      entity: `Company ${Math.floor(Math.random() * 100) + 1} Ltd`,
      transactionId: `TXN-${Date.now() - i * 1000}`,
      amount: Math.random() * 10000000 + 100000,
      confidence: Math.random() * 30 + 70, // 70-100%
      algorithm: ['benfordsLaw', 'mlAnomaly', 'networkAnalysis', 'timeSeriesAnalysis'][Math.floor(Math.random() * 4)],
      status: ['pending', 'investigating', 'confirmed', 'false_positive'][Math.floor(Math.random() * 4)],
      description: 'Anomalous pattern detected requiring further investigation',
      potentialLoss: Math.random() * 5000000 + 500000,
      investigatedBy: Math.random() > 0.5 ? `Investigator ${Math.floor(Math.random() * 5) + 1}` : null
    }));
  };

  const generateMockPatterns = () => {
    return [
      {
        id: 'PAT-001',
        name: 'Weekend High-Value Transactions',
        description: 'Unusual concentration of high-value transactions on weekends',
        confidence: 87.3,
        frequency: 23,
        riskLevel: 'medium',
        affectedEntities: 7,
        detectedBy: 'timeSeriesAnalysis',
        firstDetected: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
        lastOccurrence: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        potentialImpact: 'Tax timing manipulation'
      },
      {
        id: 'PAT-002',
        name: 'Round Number Clustering',
        description: 'Excessive use of round numbers in transaction amounts',
        confidence: 78.9,
        frequency: 45,
        riskLevel: 'low',
        affectedEntities: 12,
        detectedBy: 'benfordsLaw',
        firstDetected: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
        lastOccurrence: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        potentialImpact: 'Amount manipulation'
      },
      {
        id: 'PAT-003',
        name: 'Cross-Entity Invoice Similarities',
        description: 'Multiple entities submitting suspiciously similar invoices',
        confidence: 92.1,
        frequency: 8,
        riskLevel: 'high',
        affectedEntities: 4,
        detectedBy: 'networkAnalysis',
        firstDetected: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        lastOccurrence: new Date(Date.now() - 6 * 60 * 60 * 1000),
        potentialImpact: 'Coordinated fraud scheme'
      }
    ];
  };

  const runFraudAnalysis = async () => {
    setAnalysisRunning(true);
    try {
      // Simulate analysis running
      await new Promise(resolve => setTimeout(resolve, 3000));
      await loadFraudData();
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setAnalysisRunning(false);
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
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const getRiskLevelColor = (riskLevel) => {
    switch (riskLevel) {
      case 'high':
        return 'text-red-600 dark:text-red-400';
      case 'medium':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'low':
        return 'text-green-600 dark:text-green-400';
      default:
        return 'text-neutral-600 dark:text-neutral-400';
    }
  };

  const getAlgorithmIcon = (algorithm) => {
    switch (algorithm) {
      case 'benfordsLaw':
        return <BarChart3 className="w-4 h-4" />;
      case 'mlAnomaly':
        return <Brain className="w-4 h-4" />;
      case 'networkAnalysis':
        return <Users className="w-4 h-4" />;
      case 'timeSeriesAnalysis':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Brain className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading fraud detection analytics...</span>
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
            Tax Smart - Fraud Detection
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            AI-powered fraud detection and anomaly analysis for tax compliance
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
          
          <button 
            onClick={loadFraudData}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          
          <button 
            onClick={runFraudAnalysis}
            disabled={analysisRunning}
            className="btn-primary flex items-center gap-2"
          >
            {analysisRunning ? (
              <Activity className="w-4 h-4 animate-spin" />
            ) : (
              <Brain className="w-4 h-4" />
            )}
            {analysisRunning ? 'Analyzing...' : 'Run Analysis'}
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {fraudAnalytics.overview.flaggedTransactions}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Flagged Transactions
              </div>
              <div className="text-xs text-red-600 dark:text-red-400">
                {fraudAnalytics.overview.confirmedFraud} confirmed fraud
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {fraudAnalytics.overview.accuracyRate}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Detection Accuracy
              </div>
              <div className="text-xs text-green-600 dark:text-green-400">
                +{fraudAnalytics.overview.trendsImprovement}% improvement
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatCurrency(fraudAnalytics.overview.potentialSavings).slice(0, -3)}M
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Potential Savings
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400">
                Tax revenue protected
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {fraudAnalytics.overview.riskScore.toFixed(1)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Overall Risk Score
              </div>
              <div className="text-xs text-purple-600 dark:text-purple-400">
                Out of 10.0
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Active Alerts & AI Algorithms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Active Fraud Alerts
            </h3>
            <div className="flex gap-2">
              <button className="btn-secondary text-sm px-3 py-1">
                <Filter className="w-4 h-4" />
              </button>
              <button className="btn-secondary text-sm px-3 py-1">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {alerts.slice(0, 8).map((alert) => (
              <div key={alert.id} className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-start gap-2">
                    {getAlgorithmIcon(alert.algorithm)}
                    <div className="flex-1">
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">
                        {alert.type}
                      </h4>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                        {alert.entity} • {formatCurrency(alert.amount)}
                      </p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                    {alert.severity.toUpperCase()}
                  </span>
                </div>
                
                <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                  <span>Confidence: {alert.confidence.toFixed(1)}%</span>
                  <span>{new Date(alert.timestamp).toLocaleDateString()}</span>
                </div>
                
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-neutral-600 dark:text-neutral-400">
                    Potential Loss: {formatCurrency(alert.potentialLoss)}
                  </span>
                  <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                    Investigate →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Algorithms Status */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            AI Detection Algorithms
          </h3>
          
          <div className="space-y-4">
            {Object.entries(fraudAnalytics.algorithms).map(([key, algorithm]) => (
              <div key={key} className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-start gap-2">
                    {getAlgorithmIcon(key)}
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">
                        {algorithm.name}
                      </h4>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                        {algorithm.description}
                      </p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${algorithm.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300' : 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'}`}>
                    {algorithm.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-neutral-600 dark:text-neutral-400">Accuracy:</span>
                    <div className="font-medium text-green-600">{algorithm.accuracy}%</div>
                  </div>
                  <div>
                    <span className="text-neutral-600 dark:text-neutral-400">Detections:</span>
                    <div className="font-medium text-blue-600">{algorithm.detections}</div>
                  </div>
                  <div>
                    <span className="text-neutral-600 dark:text-neutral-400">Last Run:</span>
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {new Date(algorithm.lastRun).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Risk Categories Analysis */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Risk Category Analysis
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(fraudAnalytics.riskCategories).map(([key, category]) => (
            <div key={key} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </h4>
                <span className={`text-sm font-medium ${getRiskLevelColor(category.risk)}`}>
                  {category.risk.toUpperCase()}
                </span>
              </div>
              
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
                {category.description}
              </p>
              
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-neutral-600 dark:text-neutral-400">Cases:</span>
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">
                    {category.count}
                  </div>
                </div>
                <div>
                  <span className="text-neutral-600 dark:text-neutral-400">Savings:</span>
                  <div className="font-medium text-green-600">
                    {formatCurrency(category.savings)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Detected Patterns */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Detected Fraud Patterns
          </h3>
          <button className="btn-secondary flex items-center gap-2">
            <Eye className="w-4 h-4" />
            View All
          </button>
        </div>
        
        <div className="space-y-4">
          {patterns.map((pattern) => (
            <div key={pattern.id} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                      {pattern.name}
                    </h4>
                    <span className={`text-sm font-medium ${getRiskLevelColor(pattern.riskLevel)}`}>
                      {pattern.riskLevel.toUpperCase()} RISK
                    </span>
                  </div>
                  
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
                    {pattern.description}
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-neutral-600 dark:text-neutral-400">Confidence:</span>
                      <div className="font-medium text-blue-600">{pattern.confidence}%</div>
                    </div>
                    <div>
                      <span className="text-neutral-600 dark:text-neutral-400">Frequency:</span>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">{pattern.frequency}</div>
                    </div>
                    <div>
                      <span className="text-neutral-600 dark:text-neutral-400">Entities:</span>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">{pattern.affectedEntities}</div>
                    </div>
                    <div>
                      <span className="text-neutral-600 dark:text-neutral-400">Algorithm:</span>
                      <div className="font-medium text-purple-600 capitalize">{pattern.detectedBy}</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <button className="btn-primary text-sm px-3 py-1">
                    Investigate
                  </button>
                  <button className="btn-secondary text-sm px-3 py-1">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Top Risky Entities */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          High-Risk Entities
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-700">
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Entity
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Risk Score
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Flagged/Total
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Potential Loss
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Last Activity
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {fraudAnalytics.topRiskyEntities.map((entity) => (
                <tr key={entity.id} className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        {entity.name}
                      </div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">
                        {entity.id}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className={`text-lg font-bold ${getRiskLevelColor(entity.riskScore >= 8 ? 'high' : entity.riskScore >= 6 ? 'medium' : 'low')}`}>
                      {entity.riskScore}/10
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-sm">
                      <span className="font-medium text-red-600">{entity.flaggedTransactions}</span>
                      <span className="text-neutral-600 dark:text-neutral-400"> / {entity.totalTransactions}</span>
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {((entity.flaggedTransactions / entity.totalTransactions) * 100).toFixed(1)}% flagged
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {formatCurrency(entity.potentialLoss)}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {new Date(entity.lastActivity).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:text-red-700">
                        <AlertTriangle className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default TaxSmart;