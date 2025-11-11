import React, { useState, useEffect } from 'react';
import {
  Calculator,
  FileText,
  DollarSign,
  Percent,
  TrendingUp,
  Download,
  Calendar,
  Building,
  MapPin,
  AlertCircle,
  CheckCircle,
  Clock,
  Filter,
  Search,
  Eye,
  Edit,
  Plus,
  RefreshCw,
  BarChart3,
  Globe
} from 'lucide-react';
import Card from '../../components/Card';

const TaxCalculator = () => {
  const [calculations, setCalculations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCalculatorForm, setShowCalculatorForm] = useState(false);
  const [calculatorData, setCalculatorData] = useState({
    invoiceAmount: '',
    country: 'US',
    state: '',
    taxType: 'sales',
    customerType: 'business',
    productCategory: 'goods'
  });

  useEffect(() => {
    loadCalculations();
  }, []);

  const loadCalculations = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCalculations(generateMockCalculations());
    } catch (error) {
      console.error('Failed to load calculations:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockCalculations = () => {
    const countries = ['US', 'UK', 'DE', 'FR', 'CA', 'AU', 'JP', 'SG'];
    const taxTypes = ['VAT', 'Sales Tax', 'GST', 'Service Tax', 'Excise'];
    const statuses = ['completed', 'pending', 'reviewed'];
    
    return Array.from({ length: 20 }, (_, i) => {
      const amount = Math.floor(Math.random() * 50000 + 1000);
      const taxRate = Math.random() * 20 + 5; // 5% to 25%
      const taxAmount = amount * (taxRate / 100);
      const totalAmount = amount + taxAmount;
      
      const createdDate = new Date();
      createdDate.setDate(createdDate.getDate() - Math.floor(Math.random() * 60));

      return {
        id: `TAX-${String(i + 1).padStart(5, '0')}`,
        invoiceId: `INV-${String(Math.floor(Math.random() * 10000)).padStart(5, '0')}`,
        country: countries[Math.floor(Math.random() * countries.length)],
        taxType: taxTypes[Math.floor(Math.random() * taxTypes.length)],
        baseAmount: amount,
        taxRate: taxRate.toFixed(2),
        taxAmount: taxAmount,
        totalAmount: totalAmount,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        customerName: `Company ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
        customerType: Math.random() > 0.5 ? 'business' : 'individual',
        productCategory: ['Goods', 'Services', 'Digital', 'Mixed'][Math.floor(Math.random() * 4)],
        createdAt: createdDate,
        calculatedBy: 'System',
        notes: 'Auto-calculated based on regional tax rules',
        deductions: Math.floor(Math.random() * 1000),
        netTaxable: amount - Math.floor(Math.random() * 1000),
        jurisdiction: ['Federal', 'State', 'Local', 'Combined'][Math.floor(Math.random() * 4)]
      };
    });
  };

  const taxRates = {
    US: { federal: 0, state: 7.5, local: 2.5, total: 10 },
    UK: { VAT: 20, reducedVAT: 5, zeroVAT: 0 },
    DE: { standard: 19, reduced: 7 },
    FR: { standard: 20, reduced: 10, superReduced: 5.5 },
    CA: { GST: 5, PST: 7, HST: 13 },
    AU: { GST: 10 },
    JP: { consumption: 10 },
    SG: { GST: 8 }
  };

  const calculateTax = () => {
    const amount = parseFloat(calculatorData.invoiceAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid invoice amount');
      return;
    }

    // Get appropriate tax rate based on country
    let taxRate = 0;
    const countryRates = taxRates[calculatorData.country];
    
    if (calculatorData.country === 'US') {
      taxRate = countryRates.total;
    } else if (calculatorData.country === 'UK') {
      taxRate = countryRates.VAT;
    } else if (calculatorData.country === 'CA') {
      taxRate = countryRates.HST;
    } else {
      taxRate = Object.values(countryRates)[0];
    }

    // Apply deductions for business customers
    let deductions = 0;
    if (calculatorData.customerType === 'business') {
      deductions = amount * 0.05; // 5% business deduction
    }

    const netTaxable = amount - deductions;
    const taxAmount = netTaxable * (taxRate / 100);
    const totalAmount = amount + taxAmount;

    const newCalculation = {
      id: `TAX-${String(calculations.length + 1).padStart(5, '0')}`,
      invoiceId: `INV-${String(Math.floor(Math.random() * 10000)).padStart(5, '0')}`,
      country: calculatorData.country,
      taxType: calculatorData.taxType === 'sales' ? 'Sales Tax' : 'VAT',
      baseAmount: amount,
      taxRate: taxRate.toFixed(2),
      taxAmount: taxAmount,
      totalAmount: totalAmount,
      status: 'completed',
      customerType: calculatorData.customerType,
      productCategory: calculatorData.productCategory,
      createdAt: new Date(),
      calculatedBy: 'User',
      notes: `Calculated for ${calculatorData.country} with ${taxRate}% rate`,
      deductions: deductions,
      netTaxable: netTaxable,
      jurisdiction: 'Combined'
    };

    setCalculations([newCalculation, ...calculations]);
    setShowCalculatorForm(false);
    setCalculatorData({
      invoiceAmount: '',
      country: 'US',
      state: '',
      taxType: 'sales',
      customerType: 'business',
      productCategory: 'goods'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const stats = {
    total: calculations.length,
    totalTax: calculations.reduce((sum, calc) => sum + calc.taxAmount, 0),
    totalRevenue: calculations.reduce((sum, calc) => sum + calc.baseAmount, 0),
    avgRate: calculations.reduce((sum, calc) => sum + parseFloat(calc.taxRate), 0) / calculations.length || 0
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Tax Calculator
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Calculate taxes for invoices across different jurisdictions
          </p>
        </div>
        <button
          onClick={() => setShowCalculatorForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
        >
          <Calculator className="w-5 h-5" />
          <span>New Calculation</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Calculations</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{stats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Calculator className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Tax Collected</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                {formatCurrency(stats.totalTax)}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Revenue</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1">
                {formatCurrency(stats.totalRevenue)}
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Average Tax Rate</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mt-1">
                {stats.avgRate.toFixed(1)}%
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <Percent className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Tax Rates Reference */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
          Current Tax Rates by Region
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(taxRates).map(([country, rates]) => (
            <div key={country} className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Globe className="w-4 h-4 text-primary-600" />
                <span className="font-semibold text-neutral-900 dark:text-white">{country}</span>
              </div>
              <div className="space-y-1 text-sm">
                {Object.entries(rates).map(([type, rate]) => (
                  <div key={type} className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">{type}:</span>
                    <span className="text-neutral-900 dark:text-white font-medium">{rate}%</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Calculations Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Invoice
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Country
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Tax Type
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Base Amount
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Tax Rate
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Tax Amount
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
              {calculations.map((calc) => (
                <tr key={calc.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-neutral-900 dark:text-white">
                    {calc.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900 dark:text-white">
                    {calc.invoiceId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900 dark:text-white">
                    {calc.country}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900 dark:text-white">
                    {calc.taxType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-neutral-900 dark:text-white">
                    {formatCurrency(calc.baseAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-neutral-900 dark:text-white">
                    {calc.taxRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-green-600 dark:text-green-400">
                    {formatCurrency(calc.taxAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-neutral-900 dark:text-white">
                    {formatCurrency(calc.totalAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(calc.status)}`}>
                      {calc.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 dark:text-neutral-400">
                    {calc.createdAt.toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Calculator Modal */}
      {showCalculatorForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                Calculate Tax
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Invoice Amount
                  </label>
                  <input
                    type="number"
                    value={calculatorData.invoiceAmount}
                    onChange={(e) => setCalculatorData({...calculatorData, invoiceAmount: e.target.value})}
                    placeholder="Enter invoice amount"
                    className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Country
                    </label>
                    <select
                      value={calculatorData.country}
                      onChange={(e) => setCalculatorData({...calculatorData, country: e.target.value})}
                      className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    >
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="JP">Japan</option>
                      <option value="SG">Singapore</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Customer Type
                    </label>
                    <select
                      value={calculatorData.customerType}
                      onChange={(e) => setCalculatorData({...calculatorData, customerType: e.target.value})}
                      className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                    >
                      <option value="business">Business (B2B)</option>
                      <option value="individual">Individual (B2C)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Product Category
                  </label>
                  <select
                    value={calculatorData.productCategory}
                    onChange={(e) => setCalculatorData({...calculatorData, productCategory: e.target.value})}
                    className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
                  >
                    <option value="goods">Physical Goods</option>
                    <option value="services">Services</option>
                    <option value="digital">Digital Products</option>
                    <option value="mixed">Mixed</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-4 mt-6">
                <button
                  onClick={calculateTax}
                  className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                >
                  Calculate Tax
                </button>
                <button
                  onClick={() => setShowCalculatorForm(false)}
                  className="flex-1 px-4 py-2 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default TaxCalculator;
