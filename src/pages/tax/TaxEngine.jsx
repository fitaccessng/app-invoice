import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Settings,
  RefreshCw,
  Download,
  FileText,
  Building,
  MapPin,
  Percent,
  DollarSign,
  Users,
  Calendar,
  Filter,
  Search,
  Eye,
  Edit,
  Save,
  X,
  Plus
} from 'lucide-react';
import Card from '../../components/Card';

const TaxEngine = () => {
  const [taxRates, setTaxRates] = useState(null);
  const [computationResults, setComputationResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calculatorData, setCalculatorData] = useState({
    amount: '',
    transactionType: 'invoice',
    category: 'goods',
    state: 'lagos',
    lga: '',
    companyType: 'limited',
    vatExempt: false,
    whtCategory: 'professional_services'
  });

  useEffect(() => {
    loadTaxData();
  }, []);

  const loadTaxData = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 900));
      
      // Use mock data for frontend-only functionality
      setTaxRates(generateMockTaxRates());
      setComputationResults(generateMockComputations());
    } catch (error) {
      console.error('Failed to load tax data:', error);
      // Fallback to mock data
      setTaxRates(generateMockTaxRates());
      setComputationResults(generateMockComputations());
    } finally {
      setLoading(false);
    }
  };

  const generateMockTaxRates = () => {
    return {
      federal: {
        vat: {
          standard: 7.5,
          reduced: 0,
          exempt: 0,
          description: 'Federal VAT rate applicable nationwide'
        },
        wht: {
          dividends: 10,
          interest: 10,
          rent: 10,
          royalties: 10,
          professional_services: 5,
          technical_services: 5,
          management_services: 5,
          construction: 5,
          transport: 2.5,
          commission: 5,
          director_fees: 10
        },
        cit: {
          large_companies: 30,
          medium_companies: 20,
          small_companies: 20,
          minimum_tax: 0.5
        },
        levies: {
          education_tax: 2.5,
          nhf: 2.5,
          nsitf: 1,
          itf: 1,
          pension: 18 // Total contribution (employer + employee)
        }
      },
      states: {
        lagos: {
          name: 'Lagos State',
          payee: {
            bands: [
              { min: 0, max: 300000, rate: 7 },
              { min: 300001, max: 600000, rate: 11 },
              { min: 600001, max: 1500000, rate: 15 },
              { min: 1500001, max: 3200000, rate: 19 },
              { min: 3200001, max: Infinity, rate: 24 }
            ]
          },
          development_levy: 0.5,
          land_use_charge: 0.076,
          business_premises: {
            small: 5000,
            medium: 25000,
            large: 100000
          }
        },
        abuja: {
          name: 'Federal Capital Territory',
          payee: {
            bands: [
              { min: 0, max: 300000, rate: 1 },
              { min: 300001, max: 600000, rate: 3 },
              { min: 600001, max: 1100000, rate: 5 },
              { min: 1100001, max: 1600000, rate: 9 },
              { min: 1600001, max: 3200000, rate: 15 },
              { min: 3200001, max: Infinity, rate: 21 }
            ]
          },
          development_levy: 1
        }
      },
      lgas: {
        lagos_island: {
          name: 'Lagos Island',
          state: 'lagos',
          business_levy: 2500,
          signage_fee: 25000,
          environmental_levy: 5000
        },
        ikeja: {
          name: 'Ikeja',
          state: 'lagos',
          business_levy: 3000,
          signage_fee: 30000,
          environmental_levy: 7500
        }
      },
      exemptions: {
        vat_exempt_items: [
          'Medical and pharmaceutical products',
          'Basic food items',
          'Books and educational materials',
          'Baby products',
          'Fertilizer, seeds, and pesticides',
          'Exported goods and services'
        ],
        wht_exempt_entities: [
          'Government agencies',
          'Diplomatic missions',
          'Religious organizations (registered)',
          'NGOs (registered)',
          'Educational institutions (registered)'
        ]
      },
      effectiveDate: '2024-01-01',
      lastUpdated: '2024-11-01'
    };
  };

  const generateMockComputations = () => {
    return Array.from({ length: 20 }, (_, i) => {
      const amount = Math.random() * 10000000 + 100000; // 100K - 10M
      const transactionTypes = ['invoice', 'payment', 'dividend', 'rent', 'consultancy'];
      const type = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];
      
      const vat = type === 'invoice' ? amount * 0.075 : 0;
      const wht = ['payment', 'dividend', 'rent', 'consultancy'].includes(type) ? amount * 0.05 : 0;
      
      return {
        id: `TAX-${String(i + 1).padStart(4, '0')}`,
        transactionId: `TXN-${Date.now() - i * 1000}`,
        amount: amount,
        transactionType: type,
        computedDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        company: `Company ${Math.floor(Math.random() * 100) + 1} Ltd`,
        state: Math.random() > 0.7 ? 'abuja' : 'lagos',
        breakdown: {
          grossAmount: amount,
          vat: vat,
          wht: wht,
          educationTax: type === 'invoice' ? amount * 0.025 : 0,
          stateLevies: Math.random() * 50000,
          lgaLevies: Math.random() * 25000,
          netAmount: amount - wht,
          totalTax: vat + wht + (type === 'invoice' ? amount * 0.025 : 0)
        },
        compliance: {
          vatCompliant: true,
          whtCompliant: Math.random() > 0.1,
          filingRequired: Math.random() > 0.3,
          deadlineDate: new Date(Date.now() + Math.random() * 60 * 24 * 60 * 60 * 1000)
        },
        status: ['computed', 'filed', 'pending', 'overdue'][Math.floor(Math.random() * 4)],
        computedBy: `Tax Officer ${Math.floor(Math.random() * 5) + 1}`,
        notes: 'Automated computation based on federal and state tax matrices'
      };
    });
  };

  const calculateTax = () => {
    const amount = parseFloat(calculatorData.amount);
    if (!amount || amount <= 0) return;

    const computation = {
      grossAmount: amount,
      vat: 0,
      wht: 0,
      educationTax: 0,
      stateLevies: 0,
      lgaLevies: 0
    };

    // VAT Calculation
    if (calculatorData.transactionType === 'invoice' && !calculatorData.vatExempt) {
      computation.vat = amount * (taxRates.federal.vat.standard / 100);
    }

    // WHT Calculation
    if (['payment', 'dividend', 'rent', 'consultancy'].includes(calculatorData.transactionType)) {
      const whtRate = taxRates.federal.wht[calculatorData.whtCategory] || 5;
      computation.wht = amount * (whtRate / 100);
    }

    // Education Tax
    if (calculatorData.transactionType === 'invoice') {
      computation.educationTax = amount * (taxRates.federal.levies.education_tax / 100);
    }

    // State and LGA levies (simplified)
    const stateData = taxRates.states[calculatorData.state];
    if (stateData) {
      computation.stateLevies = amount * (stateData.development_levy / 100);
    }

    computation.totalTax = computation.vat + computation.wht + computation.educationTax + computation.stateLevies + computation.lgaLevies;
    computation.netAmount = amount - computation.wht;

    const newComputation = {
      id: `TAX-${Date.now()}`,
      transactionId: `TXN-${Date.now()}`,
      amount: amount,
      transactionType: calculatorData.transactionType,
      computedDate: new Date(),
      company: 'Current User Company',
      state: calculatorData.state,
      breakdown: computation,
      status: 'computed',
      computedBy: 'Tax Calculator',
      notes: 'Manual calculation using tax engine'
    };

    setComputationResults([newComputation, ...computationResults]);
    setShowCalculator(false);
    setCalculatorData({
      amount: '',
      transactionType: 'invoice',
      category: 'goods',
      state: 'lagos',
      lga: '',
      companyType: 'limited',
      vatExempt: false,
      whtCategory: 'professional_services'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'computed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'filed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getTransactionTypeIcon = (type) => {
    switch (type) {
      case 'invoice':
        return <FileText className="w-4 h-4" />;
      case 'payment':
        return <DollarSign className="w-4 h-4" />;
      case 'dividend':
        return <TrendingUp className="w-4 h-4" />;
      case 'rent':
        return <Building className="w-4 h-4" />;
      case 'consultancy':
        return <Users className="w-4 h-4" />;
      default:
        return <Calculator className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Calculator className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading tax computation engine...</span>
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
            Tax Computation Engine
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            VAT, WHT, and levies calculation for federal, state, and local governments
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={loadTaxData}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh Rates
          </button>
          <button 
            onClick={() => setShowCalculator(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Calculator className="w-4 h-4" />
            New Calculation
          </button>
        </div>
      </div>

      {/* Tax Rates Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Percent className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {taxRates.federal.vat.standard}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Federal VAT Rate
              </div>
              <div className="text-xs text-blue-600 dark:text-blue-400">
                Standard Rate
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {taxRates.federal.wht.professional_services}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                WHT (Professional)
              </div>
              <div className="text-xs text-green-600 dark:text-green-400">
                Standard Rate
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
                {taxRates.federal.levies.education_tax}%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Education Tax
              </div>
              <div className="text-xs text-purple-600 dark:text-purple-400">
                Federal Levy
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {Object.keys(taxRates.states).length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                States Covered
              </div>
              <div className="text-xs text-orange-600 dark:text-orange-400">
                Tax Jurisdictions
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Computations */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            Recent Tax Computations
          </h3>
          <div className="flex gap-3">
            <button className="btn-secondary flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-700">
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Transaction
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Amount
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Tax Breakdown
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Location
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Status
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {computationResults.slice(0, 10).map((computation) => (
                <tr key={computation.id} className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-neutral-100 dark:bg-neutral-800 rounded-lg flex items-center justify-center">
                        {getTransactionTypeIcon(computation.transactionType)}
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900 dark:text-neutral-100">
                          {computation.id}
                        </div>
                        <div className="text-sm text-neutral-600 dark:text-neutral-400 capitalize">
                          {computation.transactionType.replace('_', ' ')}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                      {formatCurrency(computation.amount)}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      Gross Amount
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="space-y-1">
                      {computation.breakdown.vat > 0 && (
                        <div className="text-sm">
                          <span className="text-neutral-600 dark:text-neutral-400">VAT: </span>
                          <span className="font-medium">{formatCurrency(computation.breakdown.vat)}</span>
                        </div>
                      )}
                      {computation.breakdown.wht > 0 && (
                        <div className="text-sm">
                          <span className="text-neutral-600 dark:text-neutral-400">WHT: </span>
                          <span className="font-medium">{formatCurrency(computation.breakdown.wht)}</span>
                        </div>
                      )}
                      <div className="text-sm font-medium text-primary-600">
                        Total: {formatCurrency(computation.breakdown.totalTax)}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-neutral-400" />
                      <span className="text-sm text-neutral-600 dark:text-neutral-400 capitalize">
                        {computation.state}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(computation.status)}`}>
                      {computation.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setSelectedTransaction(computation)}
                        className="p-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Tax Calculator Modal */}
      {showCalculator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Tax Calculator
              </h3>
              <button 
                onClick={() => setShowCalculator(false)}
                className="p-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Amount (₦)
                </label>
                <input
                  type="number"
                  className="input-primary"
                  placeholder="Enter amount"
                  value={calculatorData.amount}
                  onChange={(e) => setCalculatorData({...calculatorData, amount: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Transaction Type
                </label>
                <select
                  className="input-primary"
                  value={calculatorData.transactionType}
                  onChange={(e) => setCalculatorData({...calculatorData, transactionType: e.target.value})}
                >
                  <option value="invoice">Invoice (VAT applicable)</option>
                  <option value="payment">Service Payment</option>
                  <option value="dividend">Dividend Payment</option>
                  <option value="rent">Rent Payment</option>
                  <option value="consultancy">Consultancy Fee</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  State
                </label>
                <select
                  className="input-primary"
                  value={calculatorData.state}
                  onChange={(e) => setCalculatorData({...calculatorData, state: e.target.value})}
                >
                  <option value="lagos">Lagos State</option>
                  <option value="abuja">Federal Capital Territory</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  WHT Category
                </label>
                <select
                  className="input-primary"
                  value={calculatorData.whtCategory}
                  onChange={(e) => setCalculatorData({...calculatorData, whtCategory: e.target.value})}
                >
                  <option value="professional_services">Professional Services (5%)</option>
                  <option value="technical_services">Technical Services (5%)</option>
                  <option value="dividends">Dividends (10%)</option>
                  <option value="rent">Rent (10%)</option>
                  <option value="interest">Interest (10%)</option>
                  <option value="commission">Commission (5%)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={calculatorData.vatExempt}
                  onChange={(e) => setCalculatorData({...calculatorData, vatExempt: e.target.checked})}
                  className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-neutral-700 dark:text-neutral-300">VAT Exempt</span>
              </label>
            </div>

            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowCalculator(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={calculateTax}
                className="btn-primary flex items-center gap-2"
              >
                <Calculator className="w-4 h-4" />
                Calculate Tax
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TaxEngine;