import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock,
  AlertTriangle,
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Table from '../components/Table';
import Card from '../components/Card';
import Modal from '../components/Modal';

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    dateRange: '30days',
    searchTerm: ''
  });

  // Mock data
  useEffect(() => {
    const mockInvoices = [
      {
        id: 'INV-2024-001234',
        supplierName: 'Tech Solutions Ltd',
        supplierTIN: '12345678-0001',
        buyerName: 'Enterprise Corp',
        buyerTIN: '87654321-0001',
        totalAmount: 2500000.00,
        vatAmount: 375000.00,
        currency: 'NGN',
        status: 'validated',
        irn: 'IRN20241105001',
        uploadDate: '2024-11-05T10:30:00Z',
        validationDate: '2024-11-05T10:35:00Z',
        issueDate: '2024-11-04',
        dueDate: '2024-12-04'
      },
      {
        id: 'INV-2024-001235',
        supplierName: 'Digital Services Inc',
        supplierTIN: '23456789-0001',
        buyerName: 'Manufacturing Co',
        buyerTIN: '98765432-0001',
        totalAmount: 1800000.00,
        vatAmount: 270000.00,
        currency: 'NGN',
        status: 'pending',
        irn: null,
        uploadDate: '2024-11-05T09:15:00Z',
        validationDate: null,
        issueDate: '2024-11-04',
        dueDate: '2024-12-04'
      },
      {
        id: 'INV-2024-001236',
        supplierName: 'Consulting Partners',
        supplierTIN: '34567890-0001',
        buyerName: 'Retail Holdings',
        buyerTIN: '76543210-0001',
        totalAmount: 950000.00,
        vatAmount: 142500.00,
        currency: 'NGN',
        status: 'rejected',
        irn: null,
        uploadDate: '2024-11-04T16:45:00Z',
        validationDate: '2024-11-04T16:50:00Z',
        issueDate: '2024-11-03',
        dueDate: '2024-12-03'
      }
    ];

    setTimeout(() => {
      setInvoices(mockInvoices);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'validated':
        return {
          icon: CheckCircle,
          color: 'text-green-600 dark:text-green-400',
          bgColor: 'bg-green-100 dark:bg-green-900/20',
          label: 'Validated'
        };
      case 'pending':
        return {
          icon: Clock,
          color: 'text-yellow-600 dark:text-yellow-400',
          bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
          label: 'Pending'
        };
      case 'rejected':
        return {
          icon: XCircle,
          color: 'text-red-600 dark:text-red-400',
          bgColor: 'bg-red-100 dark:bg-red-900/20',
          label: 'Rejected'
        };
      default:
        return {
          icon: AlertTriangle,
          color: 'text-gray-600 dark:text-gray-400',
          bgColor: 'bg-gray-100 dark:bg-gray-900/20',
          label: 'Unknown'
        };
    }
  };

  const columns = [
    {
      key: 'id',
      label: 'Invoice ID',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {new Date(row.uploadDate).toLocaleDateString()}
          </div>
        </div>
      )
    },
    {
      key: 'supplierName',
      label: 'Supplier',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            TIN: {row.supplierTIN}
          </div>
        </div>
      )
    },
    {
      key: 'buyerName',
      label: 'Buyer',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            TIN: {row.buyerTIN}
          </div>
        </div>
      )
    },
    {
      key: 'totalAmount',
      label: 'Amount',
      render: (value, row) => (
        <div className="text-right">
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            ₦{value.toLocaleString()}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            VAT: ₦{row.vatAmount.toLocaleString()}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => {
        const config = getStatusConfig(value);
        const Icon = config.icon;
        return (
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${config.bgColor} ${config.color}`}>
            <Icon className="w-4 h-4" />
            {config.label}
          </div>
        );
      }
    },
    {
      key: 'irn',
      label: 'IRN',
      render: (value) => (
        <div className="font-mono text-sm">
          {value || <span className="text-neutral-400 dark:text-neutral-500">-</span>}
        </div>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => {
              setSelectedInvoice(row);
              setShowDetails(true);
            }}
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="Download"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Invoice Management
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Manage and track all uploaded invoices
          </p>
        </div>
        
        <Link
          to="/invoices/upload"
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Upload Invoice
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {invoices.filter(inv => inv.status === 'validated').length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Validated</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {invoices.filter(inv => inv.status === 'pending').length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Pending</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {invoices.filter(inv => inv.status === 'rejected').length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Rejected</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {invoices.length}
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Total</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search invoices..."
                value={filters.searchTerm}
                onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
              />
            </div>
          </div>
          
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            className="px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
          >
            <option value="all">All Status</option>
            <option value="validated">Validated</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
          
          <select
            value={filters.dateRange}
            onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value }))}
            className="px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
            <option value="all">All time</option>
          </select>
        </div>
      </Card>

      {/* Invoice Table */}
      <Table
        columns={columns}
        data={invoices}
        searchable={false}
        pagination={true}
        exportable={true}
      />

      {/* Invoice Details Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title="Invoice Details"
        size="lg"
      >
        {selectedInvoice && (
          <div className="space-y-6">
            {/* Status */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  {selectedInvoice.id}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {(() => {
                  const config = getStatusConfig(selectedInvoice.status);
                  const Icon = config.icon;
                  return (
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${config.bgColor} ${config.color}`}>
                      <Icon className="w-4 h-4" />
                      {config.label}
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Invoice Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Invoice Information
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Issue Date:</span>
                    <span className="text-neutral-900 dark:text-neutral-100">{selectedInvoice.issueDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Due Date:</span>
                    <span className="text-neutral-900 dark:text-neutral-100">{selectedInvoice.dueDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Currency:</span>
                    <span className="text-neutral-900 dark:text-neutral-100">{selectedInvoice.currency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">IRN:</span>
                    <span className="text-neutral-900 dark:text-neutral-100 font-mono">
                      {selectedInvoice.irn || 'Not generated'}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Amount Breakdown
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Subtotal:</span>
                    <span className="text-neutral-900 dark:text-neutral-100">
                      ₦{(selectedInvoice.totalAmount - selectedInvoice.vatAmount).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">VAT:</span>
                    <span className="text-neutral-900 dark:text-neutral-100">
                      ₦{selectedInvoice.vatAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-base border-t border-neutral-200 dark:border-neutral-700 pt-2">
                    <span className="text-neutral-900 dark:text-neutral-100">Total:</span>
                    <span className="text-neutral-900 dark:text-neutral-100">
                      ₦{selectedInvoice.totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Parties Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Supplier
                </h4>
                <div className="space-y-1 text-sm">
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">
                    {selectedInvoice.supplierName}
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-400">
                    TIN: {selectedInvoice.supplierTIN}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                  Buyer
                </h4>
                <div className="space-y-1 text-sm">
                  <div className="font-medium text-neutral-900 dark:text-neutral-100">
                    {selectedInvoice.buyerName}
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-400">
                    TIN: {selectedInvoice.buyerTIN}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <button className="btn-primary flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download
              </button>
              {selectedInvoice.status === 'validated' && !selectedInvoice.irn && (
                <Link
                  to={`/invoices/generate-irn/${selectedInvoice.id}`}
                  className="btn-secondary flex items-center gap-2"
                >
                  Generate IRN
                </Link>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default InvoiceList;