import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit,
  CheckCircle,
  AlertTriangle,
  Clock,
  Shield,
  FileText,
  Hash,
  Calendar,
  User,
  DollarSign,
  MoreVertical,
  ArrowUpRight,
  RefreshCw
} from 'lucide-react';
import Card from '../../components/Card';

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [selectedInvoices, setSelectedInvoices] = useState([]);

  const itemsPerPage = 10;

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Use mock data for frontend-only functionality
      setInvoices(generateMockInvoices());
    } catch (error) {
      console.error('Failed to load invoices:', error);
      // Set fallback mock data
      setInvoices(generateMockInvoices());
    } finally {
      setLoading(false);
    }
  };

  const generateMockInvoices = () => {
    const statuses = ['draft', 'validated', 'signed', 'submitted', 'rejected', 'cancelled'];
    const suppliers = ['Acme Corp Ltd', 'TechFlow Nigeria', 'Lagos Supplies', 'Delta Industries', 'Metro Trading'];
    const buyers = ['Federal Ministry of Health', 'Lagos State Govt', 'Dangote Group', 'MTN Nigeria', 'Access Bank'];

    return Array.from({ length: 50 }, (_, i) => ({
      id: `INV-${String(i + 1).padStart(4, '0')}`,
      invoiceNumber: `${2024}/${String(i + 1).padStart(5, '0')}`,
      supplier: suppliers[Math.floor(Math.random() * suppliers.length)],
      buyer: buyers[Math.floor(Math.random() * buyers.length)],
      date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      dueDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      totalAmount: Math.floor(Math.random() * 5000000) + 100000,
      vatAmount: function() { return this.totalAmount * 0.075; },
      currency: 'NGN',
      status: statuses[Math.floor(Math.random() * statuses.length)],
      irn: Math.random() > 0.5 ? generateIRN() : null,
      submittedAt: Math.random() > 0.6 ? new Date() : null,
      validatedAt: Math.random() > 0.4 ? new Date() : null,
      tin: `${Math.floor(Math.random() * 90000000) + 10000000}`,
      items: Math.floor(Math.random() * 10) + 1,
      attachments: Math.floor(Math.random() * 3),
    }));
  };

  const generateIRN = () => {
    return Array.from({ length: 32 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('').toUpperCase();
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'draft':
        return <FileText className="w-4 h-4 text-neutral-500" />;
      case 'validated':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'signed':
        return <Shield className="w-4 h-4 text-blue-500" />;
      case 'submitted':
        return <ArrowUpRight className="w-4 h-4 text-indigo-500" />;
      case 'rejected':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'cancelled':
        return <FileText className="w-4 h-4 text-neutral-400" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'draft':
        return 'Draft';
      case 'validated':
        return 'Validated';
      case 'signed':
        return 'Digitally Signed';
      case 'submitted':
        return 'Submitted to FIRS';
      case 'rejected':
        return 'Rejected';
      case 'cancelled':
        return 'Cancelled';
      default:
        return 'Unknown';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft':
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
      case 'validated':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'signed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'submitted':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'cancelled':
        return 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400';
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
    }
  };

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.buyer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.tin.includes(searchTerm);

    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;

    const matchesDate = (() => {
      if (dateFilter === 'all') return true;
      const now = new Date();
      const invoiceDate = new Date(invoice.date);
      
      switch (dateFilter) {
        case 'today':
          return invoiceDate.toDateString() === now.toDateString();
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return invoiceDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
          return invoiceDate >= monthAgo;
        case 'quarter':
          const quarterAgo = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
          return invoiceDate >= quarterAgo;
        default:
          return true;
      }
    })();

    return matchesSearch && matchesStatus && matchesDate;
  });

  const sortedInvoices = [...filteredInvoices].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];

    if (sortField === 'date' || sortField === 'dueDate') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (sortField === 'totalAmount' || sortField === 'vatAmount') {
      aValue = typeof aValue === 'function' ? aValue() : aValue;
      bValue = typeof bValue === 'function' ? bValue() : bValue;
    }

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const paginatedInvoices = sortedInvoices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(sortedInvoices.length / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectInvoice = (invoiceId) => {
    setSelectedInvoices(prev => 
      prev.includes(invoiceId)
        ? prev.filter(id => id !== invoiceId)
        : [...prev, invoiceId]
    );
  };

  const handleSelectAll = () => {
    if (selectedInvoices.length === paginatedInvoices.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(paginatedInvoices.map(inv => inv.id));
    }
  };

  const formatCurrency = (amount) => {
    if (typeof amount === 'function') amount = amount();
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-NG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getInvoiceStats = () => {
    const stats = invoices.reduce((acc, invoice) => {
      acc.total++;
      acc[invoice.status] = (acc[invoice.status] || 0) + 1;
      acc.totalValue += typeof invoice.totalAmount === 'function' ? invoice.totalAmount() : invoice.totalAmount;
      return acc;
    }, { total: 0, totalValue: 0 });

    return stats;
  };

  const stats = getInvoiceStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <RefreshCw className="w-6 h-6 text-primary-600 animate-spin" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading invoices...</span>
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
            Invoice Management
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Manage and track all your e-invoices
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={loadInvoices}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="btn-primary flex items-center gap-2">
            <FileText className="w-4 h-4" />
            New Invoice
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {stats.total}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Total Invoices
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {stats.submitted || 0}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Submitted
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {stats.draft || 0}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Pending
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {formatCurrency(stats.totalValue).replace('NGN', '₦')}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Total Value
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
                placeholder="Search invoices, suppliers, buyers, or TIN..."
                className="input-primary pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <select
              className="input-primary min-w-32"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="validated">Validated</option>
              <option value="signed">Signed</option>
              <option value="submitted">Submitted</option>
              <option value="rejected">Rejected</option>
              <option value="cancelled">Cancelled</option>
            </select>
            
            <select
              className="input-primary min-w-32"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
            
            <button className="btn-secondary flex items-center gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </button>
          </div>
        </div>
      </Card>

      {/* Invoice Table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedInvoices.length === paginatedInvoices.length && paginatedInvoices.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-neutral-300 dark:border-neutral-600"
                  />
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300"
                  onClick={() => handleSort('invoiceNumber')}
                >
                  Invoice Number
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300"
                  onClick={() => handleSort('supplier')}
                >
                  Supplier
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300"
                  onClick={() => handleSort('buyer')}
                >
                  Buyer
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300"
                  onClick={() => handleSort('date')}
                >
                  Date
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300"
                  onClick={() => handleSort('totalAmount')}
                >
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  IRN
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-neutral-900 divide-y divide-neutral-200 dark:divide-neutral-700">
              {paginatedInvoices.map((invoice) => (
                <tr 
                  key={invoice.id}
                  className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedInvoices.includes(invoice.id)}
                      onChange={() => handleSelectInvoice(invoice.id)}
                      className="rounded border-neutral-300 dark:border-neutral-600"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-neutral-400" />
                      <div>
                        <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                          {invoice.invoiceNumber}
                        </div>
                        <div className="text-xs text-neutral-500 dark:text-neutral-400">
                          {invoice.items} items
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {invoice.supplier}
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        TIN: {invoice.tin}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-neutral-900 dark:text-neutral-100">
                      {invoice.buyer}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-neutral-900 dark:text-neutral-100">
                      {formatDate(invoice.date)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                        {formatCurrency(invoice.totalAmount)}
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">
                        VAT: {formatCurrency(typeof invoice.vatAmount === 'function' ? invoice.vatAmount() : invoice.vatAmount)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                      {getStatusIcon(invoice.status)}
                      {getStatusText(invoice.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {invoice.irn ? (
                      <div className="flex items-center gap-1">
                        <Hash className="w-3 h-3 text-neutral-400" />
                        <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
                          {invoice.irn.slice(0, 8)}...
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-neutral-400">Not generated</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors">
                        <Eye className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors">
                        <Edit className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors">
                        <Download className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                      <button className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors">
                        <MoreVertical className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center justify-between">
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedInvoices.length)} of {sortedInvoices.length} invoices
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="btn-secondary px-3 py-1 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                <div className="flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1;
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 text-sm rounded ${
                          currentPage === page
                            ? 'bg-primary-600 text-white'
                            : 'hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-400'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                  {totalPages > 5 && (
                    <>
                      <span className="px-2 text-neutral-400">...</span>
                      <button
                        onClick={() => setCurrentPage(totalPages)}
                        className={`px-3 py-1 text-sm rounded ${
                          currentPage === totalPages
                            ? 'bg-primary-600 text-white'
                            : 'hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-400'
                        }`}
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                </div>
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="btn-secondary px-3 py-1 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Bulk Actions */}
      {selectedInvoices.length > 0 && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
          <Card className="p-4 shadow-lg border border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-4">
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                {selectedInvoices.length} invoice{selectedInvoices.length !== 1 ? 's' : ''} selected
              </span>
              
              <div className="flex gap-2">
                <button className="btn-secondary text-sm px-3 py-1">
                  Export
                </button>
                <button className="btn-secondary text-sm px-3 py-1">
                  Bulk Submit
                </button>
                <button className="btn-secondary text-sm px-3 py-1">
                  Delete
                </button>
                <button 
                  onClick={() => setSelectedInvoices([])}
                  className="btn-secondary text-sm px-3 py-1"
                >
                  Clear
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default InvoiceList;