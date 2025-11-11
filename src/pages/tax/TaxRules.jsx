import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Globe,
  MapPin,
  Building,
  Shield,
  AlertTriangle,
  CheckCircle,
  Percent,
  Calendar,
  FileText,
  Edit,
  Save,
  Plus,
  Trash2,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  BookOpen,
  Scale,
  Users
} from 'lucide-react';
import Card from '../../components/Card';

const TaxRules = () => {
  const [taxRules, setTaxRules] = useState(null);
  const [selectedJurisdiction, setSelectedJurisdiction] = useState('federal');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [editingRule, setEditingRule] = useState(null);
  const [showNewRuleModal, setShowNewRuleModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadTaxRules();
  }, []);

  const loadTaxRules = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Use mock data for frontend-only functionality
      setTaxRules(generateMockTaxRules());
    } catch (error) {
      console.error('Failed to load tax rules:', error);
      // Fallback to mock data
      setTaxRules(generateMockTaxRules());
    } finally {
      setLoading(false);
    }
  };

  const generateMockTaxRules = () => {
    return {
      federal: {
        jurisdiction: 'Federal Government of Nigeria',
        authority: 'Federal Inland Revenue Service (FIRS)',
        rules: [
          {
            id: 'FED-VAT-001',
            category: 'VAT',
            title: 'Standard VAT Rate',
            description: 'Standard Value Added Tax rate applicable to taxable goods and services',
            rate: 7.5,
            unit: 'percentage',
            applicableFrom: '2020-02-01',
            lastUpdated: '2020-01-15',
            status: 'active',
            legalBasis: 'VAT Act CAP V1 LFN 2004',
            exemptions: [
              'Medical and pharmaceutical products',
              'Basic food items (rice, beans, yam, etc.)',
              'Educational materials and books',
              'Baby products',
              'Agricultural equipment and inputs'
            ],
            conditions: [
              'Applies to goods and services supplied in Nigeria',
              'Business must be registered for VAT if turnover exceeds ₦25 million',
              'Zero-rated for exported goods and services'
            ],
            penalties: 'Penalty of 5% per month for late remittance, maximum 25%',
            filingFrequency: 'Monthly',
            dueDate: '21st of following month'
          },
          {
            id: 'FED-WHT-001',
            category: 'WHT',
            title: 'Withholding Tax on Professional Services',
            description: 'Tax withheld at source for professional service payments',
            rate: 5,
            unit: 'percentage',
            applicableFrom: '2019-01-01',
            lastUpdated: '2023-06-15',
            status: 'active',
            legalBasis: 'Personal Income Tax Act (Amendment) Act 2011',
            exemptions: [
              'Payments to government agencies',
              'Payments below ₦10,000 threshold',
              'Diplomatic payments',
              'Religious organization payments (registered)'
            ],
            conditions: [
              'Applicable to companies and individuals',
              'Withholding agent must remit within 21 days',
              'Certificate of tax deducted must be issued'
            ],
            penalties: 'Penalty of 10% per annum for late remittance',
            filingFrequency: 'Monthly',
            dueDate: '10th of following month'
          },
          {
            id: 'FED-EDT-001',
            category: 'Education Tax',
            title: 'Tertiary Education Tax',
            description: 'Tax imposed on companies to fund tertiary education development',
            rate: 2.5,
            unit: 'percentage',
            applicableFrom: '2011-01-01',
            lastUpdated: '2023-01-01',
            status: 'active',
            legalBasis: 'Tertiary Education Trust Fund Act 2011',
            exemptions: [
              'Companies with turnover below ₦100 million',
              'Educational institutions',
              'Religious organizations',
              'Charitable organizations'
            ],
            conditions: [
              'Based on assessable profits',
              'Minimum tax provisions apply',
              'Payable by registered companies only'
            ],
            penalties: 'Interest at bank lending rate plus 2%',
            filingFrequency: 'Annually',
            dueDate: 'Within 90 days of year end'
          }
        ]
      },
      states: {
        lagos: {
          jurisdiction: 'Lagos State',
          authority: 'Lagos State Internal Revenue Service (LIRS)',
          rules: [
            {
              id: 'LAG-PAYEE-001',
              category: 'PAYEE',
              title: 'Personal Income Tax (PAYEE)',
              description: 'Pay As You Earn tax on employment income',
              rate: 'graduated',
              bands: [
                { min: 0, max: 300000, rate: 7, annual: true },
                { min: 300001, max: 600000, rate: 11, annual: true },
                { min: 600001, max: 1500000, rate: 15, annual: true },
                { min: 1500001, max: 3200000, rate: 19, annual: true },
                { min: 3200001, max: Infinity, rate: 24, annual: true }
              ],
              unit: 'percentage',
              applicableFrom: '2018-01-01',
              lastUpdated: '2023-01-01',
              status: 'active',
              legalBasis: 'Lagos State Personal Income Tax Law 2018',
              exemptions: [
                'Annual income below ₦300,000',
                'Pension contributions (up to 8% of basic salary)',
                'Life insurance premiums (up to ₦50,000)',
                'National Housing Fund contributions'
              ],
              conditions: [
                'Applicable to residents of Lagos State',
                'Employers must register as withholding agents',
                'Monthly remittance required'
              ],
              penalties: 'Penalty of 5% for first month, then 2% per month thereafter',
              filingFrequency: 'Monthly for employers, Annual for individuals',
              dueDate: '15th of following month (employers)'
            },
            {
              id: 'LAG-DEV-001',
              category: 'Development Levy',
              title: 'Lagos State Development Levy',
              description: 'Levy for infrastructure and development projects',
              rate: 0.5,
              unit: 'percentage',
              applicableFrom: '2020-01-01',
              lastUpdated: '2023-01-01',
              status: 'active',
              legalBasis: 'Lagos State Development Levy Law 2020',
              exemptions: [
                'SMEs with turnover below ₦25 million',
                'Start-ups in first year of operation',
                'Export-oriented businesses'
              ],
              conditions: [
                'Based on annual turnover',
                'Minimum levy of ₦5,000',
                'Maximum levy of ₦500,000'
              ],
              penalties: 'Penalty of 2% per month for late payment',
              filingFrequency: 'Annually',
              dueDate: '31st March following assessment year'
            }
          ]
        },
        abuja: {
          jurisdiction: 'Federal Capital Territory',
          authority: 'FCT Internal Revenue Service',
          rules: [
            {
              id: 'FCT-PAYEE-001',
              category: 'PAYEE',
              title: 'FCT Personal Income Tax',
              description: 'Personal income tax for FCT residents',
              rate: 'graduated',
              bands: [
                { min: 0, max: 300000, rate: 1, annual: true },
                { min: 300001, max: 600000, rate: 3, annual: true },
                { min: 600001, max: 1100000, rate: 5, annual: true },
                { min: 1100001, max: 1600000, rate: 9, annual: true },
                { min: 1600001, max: 3200000, rate: 15, annual: true },
                { min: 3200001, max: Infinity, rate: 21, annual: true }
              ],
              unit: 'percentage',
              applicableFrom: '2019-01-01',
              lastUpdated: '2023-01-01',
              status: 'active',
              legalBasis: 'FCT Personal Income Tax Regulations 2019',
              exemptions: [
                'Annual income below ₦300,000',
                'Approved retirement benefits',
                'Diplomatic allowances'
              ],
              conditions: [
                'Applicable to FCT residents',
                'Consolidated Relief Allowance of ₦200,000 + 20% of gross income',
                'Minimum tax provisions apply'
              ],
              penalties: 'Interest at Central Bank rate plus 5%',
              filingFrequency: 'Annual',
              dueDate: '31st March following year of assessment'
            }
          ]
        }
      },
      lgas: {
        lagos_island: {
          jurisdiction: 'Lagos Island LGA',
          authority: 'Lagos Island Local Government Area',
          parent: 'lagos',
          rules: [
            {
              id: 'LI-BUS-001',
              category: 'Business Permit',
              title: 'Business Registration and Permit Fee',
              description: 'Annual business registration and operating permit',
              rate: 'fixed',
              amounts: {
                micro: 2500,
                small: 15000,
                medium: 50000,
                large: 150000
              },
              unit: 'naira',
              applicableFrom: '2023-01-01',
              lastUpdated: '2023-12-01',
              status: 'active',
              legalBasis: 'Lagos Island LGA Business Permit By-law 2023',
              exemptions: [
                'Religious organizations',
                'Registered NGOs',
                'Educational institutions',
                'Start-ups in first 6 months'
              ],
              conditions: [
                'Annual renewal required',
                'Business address verification mandatory',
                'Tax clearance certificate required for medium/large businesses'
              ],
              penalties: 'Late renewal penalty of 25% after 30 days',
              filingFrequency: 'Annual',
              dueDate: '31st January each year'
            },
            {
              id: 'LI-ENV-001',
              category: 'Environmental Levy',
              title: 'Environmental Impact and Sanitation Levy',
              description: 'Levy for environmental management and waste disposal',
              rate: 'fixed',
              amounts: {
                residential: 1200,
                commercial: 5000,
                industrial: 25000,
                hospitality: 15000
              },
              unit: 'naira',
              applicableFrom: '2023-01-01',
              lastUpdated: '2023-06-01',
              status: 'active',
              legalBasis: 'Environmental Management By-law 2023',
              exemptions: [
                'Government offices',
                'Embassies and diplomatic missions',
                'Registered hospitals and clinics'
              ],
              conditions: [
                'Quarterly payment',
                'Waste management compliance required',
                'Environmental clearance certificate needed'
              ],
              penalties: 'Penalty of ₦500 per month for late payment',
              filingFrequency: 'Quarterly',
              dueDate: 'Last day of each quarter'
            }
          ]
        }
      },
      compliance: {
        frameworks: [
          {
            id: 'OECD-BEPS',
            name: 'OECD Base Erosion and Profit Shifting (BEPS)',
            description: 'International tax avoidance prevention framework',
            status: 'implementing',
            implementationDate: '2024-01-01',
            applicableRules: ['transfer_pricing', 'thin_capitalization', 'cfc_rules'],
            impact: 'High - affects multinational corporations'
          },
          {
            id: 'ECOWAS-TAX',
            name: 'ECOWAS Tax Harmonization',
            description: 'Regional tax coordination for West African countries',
            status: 'monitoring',
            implementationDate: '2025-01-01',
            applicableRules: ['cross_border_transactions', 'vat_harmonization'],
            impact: 'Medium - affects regional trade'
          }
        ],
        updates: [
          {
            date: '2024-01-15',
            jurisdiction: 'federal',
            change: 'VAT registration threshold increased to ₦25 million',
            impact: 'Reduced compliance burden for SMEs',
            effectiveDate: '2024-02-01'
          },
          {
            date: '2023-12-01',
            jurisdiction: 'lagos',
            change: 'Introduction of electronic tax filing system',
            impact: 'Mandatory e-filing for all businesses',
            effectiveDate: '2024-01-01'
          }
        ]
      },
      lastUpdated: '2024-11-07',
      version: '2024.1',
      nextReview: '2025-01-01'
    };
  };

  const getJurisdictionRules = () => {
    if (!taxRules) return [];
    
    let rules = [];
    
    if (selectedJurisdiction === 'federal') {
      rules = taxRules.federal.rules;
    } else if (selectedJurisdiction === 'states') {
      Object.values(taxRules.states).forEach(state => {
        rules = [...rules, ...state.rules.map(rule => ({ ...rule, state: state.jurisdiction }))];
      });
    } else if (selectedJurisdiction === 'lgas') {
      Object.values(taxRules.lgas).forEach(lga => {
        rules = [...rules, ...lga.rules.map(rule => ({ ...rule, lga: lga.jurisdiction }))];
      });
    } else if (taxRules.states[selectedJurisdiction]) {
      rules = taxRules.states[selectedJurisdiction].rules;
    } else if (taxRules.lgas[selectedJurisdiction]) {
      rules = taxRules.lgas[selectedJurisdiction].rules;
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      rules = rules.filter(rule => rule.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Filter by search term
    if (searchTerm) {
      rules = rules.filter(rule => 
        rule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rule.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rule.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return rules;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'implementing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'monitoring':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'vat':
        return <Percent className="w-4 h-4" />;
      case 'wht':
        return <Shield className="w-4 h-4" />;
      case 'payee':
        return <Users className="w-4 h-4" />;
      case 'education tax':
        return <BookOpen className="w-4 h-4" />;
      case 'development levy':
        return <Building className="w-4 h-4" />;
      case 'business permit':
        return <FileText className="w-4 h-4" />;
      case 'environmental levy':
        return <Globe className="w-4 h-4" />;
      default:
        return <Scale className="w-4 h-4" />;
    }
  };

  const formatRate = (rule) => {
    if (rule.rate === 'graduated' && rule.bands) {
      return `${rule.bands[0].rate}% - ${rule.bands[rule.bands.length - 1].rate}%`;
    } else if (rule.rate === 'fixed' && rule.amounts) {
      const amounts = Object.values(rule.amounts);
      return `₦${Math.min(...amounts).toLocaleString()} - ₦${Math.max(...amounts).toLocaleString()}`;
    } else if (typeof rule.rate === 'number') {
      return `${rule.rate}%`;
    }
    return 'Variable';
  };

  const filteredRules = getJurisdictionRules();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Settings className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading tax rules matrix...</span>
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
            Tax Rules Matrix
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Federal, state, and local government tax rules and regulations
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={loadTaxRules}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button 
            onClick={() => setShowNewRuleModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Rule
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {taxRules.federal.rules.length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Federal Rules
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {Object.keys(taxRules.states).length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                State Jurisdictions
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {Object.keys(taxRules.lgas).length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                LGA Jurisdictions
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {taxRules.compliance.updates.length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Recent Updates
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search rules by title, description, or category..."
                className="input-primary pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <select
              className="input-primary"
              value={selectedJurisdiction}
              onChange={(e) => setSelectedJurisdiction(e.target.value)}
            >
              <option value="federal">Federal Rules</option>
              <option value="states">All States</option>
              <option value="lgas">All LGAs</option>
              <option value="lagos">Lagos State</option>
              <option value="abuja">FCT Abuja</option>
              <option value="lagos_island">Lagos Island LGA</option>
            </select>
            
            <select
              className="input-primary"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="vat">VAT</option>
              <option value="wht">WHT</option>
              <option value="payee">PAYEE Tax</option>
              <option value="education tax">Education Tax</option>
              <option value="development levy">Development Levy</option>
              <option value="business permit">Business Permit</option>
              <option value="environmental levy">Environmental Levy</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Rules List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredRules.map((rule) => (
          <Card key={rule.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-800 rounded-lg flex items-center justify-center">
                      {getCategoryIcon(rule.category)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                        {rule.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          {rule.id}
                        </span>
                        <span className="flex items-center gap-1">
                          <Scale className="w-4 h-4" />
                          {rule.category}
                        </span>
                        {rule.state && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {rule.state}
                          </span>
                        )}
                        {rule.lga && (
                          <span className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            {rule.lga}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(rule.status)}`}>
                      {rule.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  {rule.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Tax Rate
                    </h4>
                    <div className="text-lg font-bold text-primary-600 dark:text-primary-400">
                      {formatRate(rule)}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Filing Frequency
                    </h4>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {rule.filingFrequency}
                    </div>
                    <div className="text-sm text-neutral-500 dark:text-neutral-500">
                      Due: {rule.dueDate}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Legal Basis
                    </h4>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {rule.legalBasis}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Exemptions
                    </h4>
                    <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
                      {rule.exemptions.slice(0, 3).map((exemption, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {exemption}
                        </li>
                      ))}
                      {rule.exemptions.length > 3 && (
                        <li className="text-neutral-500 dark:text-neutral-500">
                          +{rule.exemptions.length - 3} more exemptions
                        </li>
                      )}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                      Key Conditions
                    </h4>
                    <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
                      {rule.conditions.slice(0, 3).map((condition, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                          {condition}
                        </li>
                      ))}
                      {rule.conditions.length > 3 && (
                        <li className="text-neutral-500 dark:text-neutral-500">
                          +{rule.conditions.length - 3} more conditions
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-neutral-500 dark:text-neutral-400">
                  <span>
                    Effective from: {new Date(rule.applicableFrom).toLocaleDateString()}
                  </span>
                  <span>
                    Last updated: {new Date(rule.lastUpdated).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:w-48">
                <button
                  onClick={() => setEditingRule(rule)}
                  className="btn-primary flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
                
                <button className="btn-secondary flex items-center justify-center gap-2">
                  <Edit className="w-4 h-4" />
                  Edit Rule
                </button>
                
                <button className="btn-secondary flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </button>
                
                <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
                  <div>Penalties:</div>
                  <div className="text-wrap">{rule.penalties}</div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredRules.length === 0 && (
        <Card className="p-12 text-center">
          <Settings className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
            No Tax Rules Found
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-4">
            {searchTerm || selectedCategory !== 'all' 
              ? 'No rules match your current filters. Try adjusting your search criteria.'
              : 'No tax rules available for the selected jurisdiction.'
            }
          </p>
        </Card>
      )}
    </div>
  );
};

export default TaxRules;