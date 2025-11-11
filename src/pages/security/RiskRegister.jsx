import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Shield, 
  Plus,
  Search,
  Filter,
  Clock,
  TrendingUp,
  TrendingDown,
  Calendar,
  User,
  Building,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  AlertCircle,
  Activity,
  BarChart3,
  Download,
  RefreshCw,
  Bell
} from 'lucide-react';
import Card from '../../components/Card';

const RiskRegister = () => {
  const [risks, setRisks] = useState([]);
  const [riskMetrics, setRiskMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRisk, setSelectedRisk] = useState(null);
  const [showNewRiskModal, setShowNewRiskModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('risk_score');

  useEffect(() => {
    loadRiskData();
  }, []);

  const loadRiskData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 950));
      
      // Use mock data for frontend-only functionality
      setRisks(generateMockRisks());
      setRiskMetrics(generateMockRiskMetrics());
    } catch (error) {
      console.error('Failed to load risk data:', error);
      // Fallback to mock data
      setRisks(generateMockRisks());
      setRiskMetrics(generateMockRiskMetrics());
    } finally {
      setLoading(false);
    }
  };

  const generateMockRiskMetrics = () => {
    return {
      overview: {
        totalRisks: 47,
        criticalRisks: 5,
        highRisks: 12,
        mediumRisks: 18,
        lowRisks: 12,
        riskTrend: '+2.3%', // increase/decrease this month
        averageRiskScore: 6.4,
        overdueActions: 8,
        completedActions: 23
      },
      categories: {
        'Cyber Security': { count: 15, avgScore: 7.2 },
        'Data Privacy': { count: 12, avgScore: 6.8 },
        'Compliance': { count: 8, avgScore: 5.9 },
        'Operational': { count: 7, avgScore: 5.4 },
        'Financial': { count: 3, avgScore: 4.2 },
        'Reputational': { count: 2, avgScore: 8.1 }
      },
      trends: Array.from({ length: 12 }, (_, i) => {
        const month = new Date();
        month.setMonth(month.getMonth() - (11 - i));
        return {
          month: month.toISOString().slice(0, 7),
          identified: Math.floor(Math.random() * 8) + 2,
          resolved: Math.floor(Math.random() * 6) + 1,
          avgScore: Math.random() * 3 + 5
        };
      }),
      riskMatrix: {
        // Impact vs Probability matrix data
        veryHigh: { veryLow: 0, low: 1, medium: 2, high: 1, veryHigh: 1 },
        high: { veryLow: 1, low: 2, medium: 4, high: 3, veryHigh: 2 },
        medium: { veryLow: 2, low: 3, medium: 6, high: 4, veryHigh: 1 },
        low: { veryLow: 3, low: 5, medium: 3, high: 1, veryHigh: 0 },
        veryLow: { veryLow: 4, low: 2, medium: 1, high: 0, veryHigh: 0 }
      }
    };
  };

  const generateMockRisks = () => {
    const categories = [
      'Cyber Security', 'Data Privacy', 'Compliance', 'Operational', 
      'Financial', 'Reputational', 'Strategic', 'Legal'
    ];
    
    const statuses = ['open', 'monitoring', 'mitigating', 'closed', 'escalated'];
    
    const riskTitles = [
      'Unauthorized Data Access',
      'DDoS Attack Vulnerability',
      'NDPA Compliance Gap',
      'API Rate Limiting Failure',
      'Database Backup Corruption',
      'Third-party Integration Risk',
      'Staff Turnover Impact',
      'Regulatory Change Impact',
      'System Downtime Risk',
      'Data Breach Exposure',
      'Invoice Processing Delays',
      'Authentication Bypass',
      'Encryption Key Compromise',
      'Mobile App Security Gap',
      'Network Infrastructure Failure',
      'Vendor Dependency Risk',
      'Audit Finding Resolution',
      'User Access Control Weakness',
      'Business Continuity Risk',
      'Reputation Damage Risk'
    ];

    return Array.from({ length: 47 }, (_, i) => {
      const identifiedDate = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000);
      const probability = Math.floor(Math.random() * 5) + 1; // 1-5
      const impact = Math.floor(Math.random() * 5) + 1; // 1-5
      const riskScore = probability * impact; // 1-25
      
      const actionCount = Math.floor(Math.random() * 5) + 1;
      const completedActions = Math.floor(actionCount * Math.random());
      
      return {
        id: `RISK-${String(i + 1).padStart(4, '0')}`,
        title: riskTitles[Math.floor(Math.random() * riskTitles.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        description: 'Detailed risk description covering the potential threat, vulnerabilities, and business impact. Includes analysis of current controls and recommended mitigation strategies.',
        owner: `Risk Owner ${Math.floor(Math.random() * 10) + 1}`,
        identifiedBy: `User ${Math.floor(Math.random() * 20) + 1}`,
        identifiedDate: identifiedDate,
        lastReviewed: new Date(identifiedDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000),
        nextReview: new Date(Date.now() + Math.random() * 90 * 24 * 60 * 60 * 1000),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        probability: probability,
        impact: impact,
        riskScore: riskScore,
        inherentRisk: riskScore + Math.floor(Math.random() * 5), // Slightly higher
        residualRisk: Math.max(1, riskScore - Math.floor(Math.random() * 3)), // Lower after controls
        tolerance: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
        appetite: ['Conservative', 'Moderate', 'Aggressive'][Math.floor(Math.random() * 3)],
        controls: [
          'Access Control Systems',
          'Security Monitoring',
          'Regular Audits',
          'Staff Training',
          'Backup Systems',
          'Encryption',
          'Network Segmentation',
          'Incident Response Plan'
        ].slice(0, Math.floor(Math.random() * 4) + 2),
        actions: Array.from({ length: actionCount }, (_, j) => ({
          id: `ACT-${i}-${j}`,
          description: `Risk mitigation action ${j + 1} for addressing identified vulnerabilities`,
          owner: `Action Owner ${Math.floor(Math.random() * 5) + 1}`,
          dueDate: new Date(Date.now() + Math.random() * 60 * 24 * 60 * 60 * 1000),
          status: j < completedActions ? 'completed' : Math.random() > 0.5 ? 'in_progress' : 'pending',
          priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)]
        })),
        affectedSystems: [
          'Authentication Service',
          'Invoice Management',
          'API Gateway',
          'Database Systems',
          'Mobile Applications',
          'Web Portal',
          'Integration Layer'
        ].slice(0, Math.floor(Math.random() * 3) + 1),
        complianceFrameworks: [
          'ISO 27001', 'NIST', 'NDPA', 'GDPR', 'PCI DSS'
        ].slice(0, Math.floor(Math.random() * 2) + 1),
        businessImpact: {
          financial: `₦${(Math.random() * 50 + 10).toFixed(1)}M`,
          operational: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
          reputational: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
          regulatory: Math.random() > 0.7
        },
        escalationPath: [
          'Risk Owner',
          'Department Head',
          'CISO',
          'Executive Team',
          'Board of Directors'
        ].slice(0, Math.floor(Math.random() * 3) + 2),
        tags: [
          'security', 'compliance', 'operational', 'high-priority', 'board-level',
          'regulatory', 'financial-impact', 'customer-facing'
        ].slice(0, Math.floor(Math.random() * 3) + 1)
      };
    });
  };

  const getRiskLevelColor = (score) => {
    if (score >= 20) return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
    if (score >= 15) return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300';
    if (score >= 10) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
    if (score >= 5) return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
    return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
  };

  const getRiskLevel = (score) => {
    if (score >= 20) return 'Critical';
    if (score >= 15) return 'High';
    if (score >= 10) return 'Medium';
    if (score >= 5) return 'Low';
    return 'Very Low';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'monitoring':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'mitigating':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'closed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'escalated':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const getActionStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'pending':
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const filteredRisks = risks
    .filter(risk => {
      if (filterStatus !== 'all' && risk.status !== filterStatus) return false;
      if (filterCategory !== 'all' && risk.category !== filterCategory) return false;
      if (searchTerm && !risk.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !risk.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !risk.owner.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'risk_score':
          return b.riskScore - a.riskScore;
        case 'date':
          return new Date(b.identifiedDate) - new Date(a.identifiedDate);
        case 'review':
          return new Date(a.nextReview) - new Date(b.nextReview);
        case 'owner':
          return a.owner.localeCompare(b.owner);
        default:
          return 0;
      }
    });

  const isOverdue = (date) => {
    return new Date(date) < new Date();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading risk register...</span>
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
            Risk Register
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Comprehensive risk identification, assessment, and management
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={loadRiskData}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button 
            onClick={() => setShowNewRiskModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Risk
          </button>
        </div>
      </div>

      {/* Risk Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {riskMetrics.overview.criticalRisks}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Critical Risks
              </div>
              <div className="flex items-center gap-1 text-xs">
                {riskMetrics.overview.riskTrend.startsWith('+') ? (
                  <TrendingUp className="w-3 h-3 text-red-500" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-green-500" />
                )}
                <span className={riskMetrics.overview.riskTrend.startsWith('+') ? 'text-red-500' : 'text-green-500'}>
                  {riskMetrics.overview.riskTrend}
                </span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {riskMetrics.overview.highRisks}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                High Risks
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                {riskMetrics.overview.mediumRisks} Medium, {riskMetrics.overview.lowRisks} Low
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
                {riskMetrics.overview.overdueActions}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Overdue Actions
              </div>
              <div className="text-xs text-green-600 dark:text-green-400">
                {riskMetrics.overview.completedActions} Completed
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
                {riskMetrics.overview.averageRiskScore.toFixed(1)}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Avg Risk Score
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Out of 25
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Risk Category Breakdown */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
          Risk Categories
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(riskMetrics.categories).map(([category, data]) => (
            <div key={category} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                  {category}
                </h4>
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  {data.count} risks
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  Avg Score:
                </span>
                <span className={`font-medium ${data.avgScore >= 15 ? 'text-red-600' : data.avgScore >= 10 ? 'text-yellow-600' : 'text-green-600'}`}>
                  {data.avgScore.toFixed(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search risks by title, description, or owner..."
                className="input-primary pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <select
              className="input-primary"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="monitoring">Monitoring</option>
              <option value="mitigating">Mitigating</option>
              <option value="escalated">Escalated</option>
              <option value="closed">Closed</option>
            </select>
            
            <select
              className="input-primary"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {Object.keys(riskMetrics.categories).map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <select
              className="input-primary"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="risk_score">Sort by Risk Score</option>
              <option value="date">Sort by Date</option>
              <option value="review">Sort by Review Date</option>
              <option value="owner">Sort by Owner</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Risk List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredRisks.map((risk) => (
          <Card key={risk.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Main Risk Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                      {risk.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {risk.owner}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Identified: {new Date(risk.identifiedDate).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Building className="w-4 h-4" />
                        {risk.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelColor(risk.riskScore)}`}>
                      {getRiskLevel(risk.riskScore)} ({risk.riskScore})
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(risk.status)}`}>
                      {risk.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  {risk.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {/* Risk Assessment */}
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Risk Assessment
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Probability</span>
                        <span className="font-medium">{risk.probability}/5</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Impact</span>
                        <span className="font-medium">{risk.impact}/5</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Inherent Risk</span>
                        <span className="font-medium text-red-600">{risk.inherentRisk}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Residual Risk</span>
                        <span className="font-medium text-blue-600">{risk.residualRisk}</span>
                      </div>
                    </div>
                  </div>

                  {/* Controls & Actions */}
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Controls & Actions
                    </h4>
                    <div className="space-y-1 mb-3">
                      {risk.controls.slice(0, 3).map((control, index) => (
                        <div key={index} className="text-sm text-neutral-600 dark:text-neutral-400">
                          • {control}
                        </div>
                      ))}
                      {risk.controls.length > 3 && (
                        <div className="text-sm text-neutral-500 dark:text-neutral-500">
                          +{risk.controls.length - 3} more
                        </div>
                      )}
                    </div>
                    <div className="text-sm">
                      <span className="text-neutral-600 dark:text-neutral-400">Actions: </span>
                      <span className="font-medium">{risk.actions.filter(a => a.status === 'completed').length}/{risk.actions.length} completed</span>
                    </div>
                  </div>

                  {/* Business Impact */}
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Business Impact
                    </h4>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Financial</span>
                        <span className="font-medium">{risk.businessImpact.financial}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Operational</span>
                        <span className={`font-medium ${risk.businessImpact.operational === 'High' ? 'text-red-600' : risk.businessImpact.operational === 'Medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                          {risk.businessImpact.operational}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600 dark:text-neutral-400">Reputational</span>
                        <span className={`font-medium ${risk.businessImpact.reputational === 'High' ? 'text-red-600' : risk.businessImpact.reputational === 'Medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                          {risk.businessImpact.reputational}
                        </span>
                      </div>
                      {risk.businessImpact.regulatory && (
                        <div className="text-xs text-red-600 dark:text-red-400 font-medium">
                          Regulatory Impact
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Items */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                      Action Items
                    </h4>
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      {risk.actions.filter(a => a.status === 'completed').length} of {risk.actions.length} completed
                    </span>
                  </div>
                  <div className="space-y-2">
                    {risk.actions.slice(0, 2).map((action) => (
                      <div key={action.id} className="flex items-center justify-between p-2 bg-neutral-50 dark:bg-neutral-800 rounded">
                        <div className="flex-1">
                          <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                            {action.description}
                          </div>
                          <div className="text-xs text-neutral-600 dark:text-neutral-400">
                            Due: {new Date(action.dueDate).toLocaleDateString()} • {action.owner}
                            {isOverdue(action.dueDate) && action.status !== 'completed' && (
                              <span className="text-red-600 ml-2">OVERDUE</span>
                            )}
                          </div>
                        </div>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getActionStatusColor(action.status)}`}>
                          {action.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                    ))}
                    {risk.actions.length > 2 && (
                      <div className="text-sm text-neutral-500 dark:text-neutral-500 text-center">
                        +{risk.actions.length - 2} more actions
                      </div>
                    )}
                  </div>
                </div>

                {/* Next Review & Alerts */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <span className="text-neutral-600 dark:text-neutral-400">
                      Next Review: {new Date(risk.nextReview).toLocaleDateString()}
                      {isOverdue(risk.nextReview) && (
                        <span className="text-red-600 ml-1">OVERDUE</span>
                      )}
                    </span>
                    <span className="text-neutral-600 dark:text-neutral-400">
                      Risk Appetite: {risk.appetite}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {risk.actions.some(a => isOverdue(a.dueDate) && a.status !== 'completed') && (
                      <Bell className="w-4 h-4 text-red-500" title="Overdue actions" />
                    )}
                    {isOverdue(risk.nextReview) && (
                      <AlertTriangle className="w-4 h-4 text-orange-500" title="Review overdue" />
                    )}
                  </div>
                </div>
              </div>

              {/* Actions Panel */}
              <div className="flex flex-col gap-3 lg:w-48">
                <button
                  onClick={() => setSelectedRisk(risk)}
                  className="btn-primary flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
                
                <button className="btn-secondary flex items-center justify-center gap-2">
                  <Edit className="w-4 h-4" />
                  Edit Risk
                </button>
                
                <button className="btn-secondary flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </button>
                
                {risk.status === 'open' && (
                  <button className="btn-secondary flex items-center justify-center gap-2 text-yellow-600 hover:text-yellow-700">
                    <CheckCircle className="w-4 h-4" />
                    Start Mitigation
                  </button>
                )}
                
                <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 space-y-1">
                  <div>ID: {risk.id}</div>
                  <div>Systems: {risk.affectedSystems.length}</div>
                  <div>Frameworks: {risk.complianceFrameworks.join(', ')}</div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredRisks.length === 0 && (
        <Card className="p-12 text-center">
          <Shield className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
            No Risks Found
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-4">
            {searchTerm || filterStatus !== 'all' || filterCategory !== 'all'
              ? 'No risks match your current filters. Try adjusting your search criteria.'
              : 'Start building your risk register by adding the first risk.'
            }
          </p>
          <button 
            onClick={() => setShowNewRiskModal(true)}
            className="btn-primary"
          >
            Add First Risk
          </button>
        </Card>
      )}
    </div>
  );
};

export default RiskRegister;