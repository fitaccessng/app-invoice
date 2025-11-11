import React, { useState, useEffect } from 'react';
import {
  Users,
  Building,
  Mail,
  Phone,
  MapPin,
  DollarSign,
  FileText,
  TrendingUp,
  Calendar,
  Plus,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  Activity,
  CreditCard,
  Globe
} from 'lucide-react';
import Card from '../../components/Card';

const ClientManagement = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showAddClientForm, setShowAddClientForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTier, setFilterTier] = useState('all');

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setClients(generateMockClients());
    } catch (error) {
      console.error('Failed to load clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockClients = () => {
    const tiers = ['Enterprise', 'Premium', 'Standard', 'Basic'];
    const statuses = ['active', 'inactive', 'pending', 'suspended'];
    const industries = ['Technology', 'Finance', 'Healthcare', 'Retail', 'Manufacturing', 'Education'];
    const countries = ['United States', 'United Kingdom', 'Germany', 'France', 'Canada', 'Australia'];
    
    return Array.from({ length: 50 }, (_, i) => {
      const joinDate = new Date();
      joinDate.setDate(joinDate.getDate() - Math.floor(Math.random() * 730)); // Up to 2 years ago
      
      const invoiceCount = Math.floor(Math.random() * 200 + 10);
      const totalRevenue = Math.floor(Math.random() * 500000 + 10000);
      const avgInvoiceValue = totalRevenue / invoiceCount;
      const paidInvoices = Math.floor(invoiceCount * (0.7 + Math.random() * 0.25));
      const pendingInvoices = invoiceCount - paidInvoices;
      
      const lastInvoiceDate = new Date();
      lastInvoiceDate.setDate(lastInvoiceDate.getDate() - Math.floor(Math.random() * 60));

      return {
        id: `CLT-${String(i + 1).padStart(5, '0')}`,
        name: `${['Acme', 'Global', 'Tech', 'Smart', 'Digital', 'Prime', 'Elite', 'Apex'][Math.floor(Math.random() * 8)]} ${['Corp', 'Industries', 'Solutions', 'Systems', 'Group', 'Enterprises'][Math.floor(Math.random() * 6)]}`,
        industry: industries[Math.floor(Math.random() * industries.length)],
        tier: tiers[Math.floor(Math.random() * tiers.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        contactPerson: `${['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily'][Math.floor(Math.random() * 6)]} ${['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia'][Math.floor(Math.random() * 6)]}`,
        email: `contact${i + 1}@client${i + 1}.com`,
        phone: `+1 ${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
        country: countries[Math.floor(Math.random() * countries.length)],
        address: `${Math.floor(Math.random() * 9999 + 1)} Main St, Suite ${Math.floor(Math.random() * 999 + 1)}`,
        taxId: `TX${Math.floor(Math.random() * 90000000 + 10000000)}`,
        joinDate: joinDate,
        lastInvoiceDate: lastInvoiceDate,
        totalInvoices: invoiceCount,
        paidInvoices: paidInvoices,
        pendingInvoices: pendingInvoices,
        totalRevenue: totalRevenue,
        avgInvoiceValue: avgInvoiceValue,
        avgPaymentTime: Math.floor(Math.random() * 30 + 5), // 5-35 days
        creditLimit: Math.floor(Math.random() * 100000 + 10000),
        outstandingBalance: Math.floor(Math.random() * 50000),
        paymentTerms: ['Net 30', 'Net 60', 'Net 90', 'Due on Receipt'][Math.floor(Math.random() * 4)],
        preferredPaymentMethod: ['Bank Transfer', 'Credit Card', 'PayPal', 'Wire Transfer'][Math.floor(Math.random() * 4)],
        rating: Math.floor(Math.random() * 2 + 3), // 3-5 stars
        notes: 'Long-standing client with excellent payment history',
        website: `www.client${i + 1}.com`,
        employees: Math.floor(Math.random() * 10000 + 50)
      };
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'suspended':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Enterprise':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'Premium':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Standard':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'Basic':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || client.status === filterStatus;
    const matchesTier = filterTier === 'all' || client.tier === filterTier;
    return matchesSearch && matchesStatus && matchesTier;
  });

  const stats = {
    total: clients.length,
    active: clients.filter(c => c.status === 'active').length,
    totalRevenue: clients.reduce((sum, c) => sum + c.totalRevenue, 0),
    avgRevenue: clients.reduce((sum, c) => sum + c.totalRevenue, 0) / clients.length || 0,
    enterprise: clients.filter(c => c.tier === 'Enterprise').length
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
            Client Management
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Manage client relationships and business accounts
          </p>
        </div>
        <button
          onClick={() => setShowAddClientForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Add Client</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Clients</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{stats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Active Clients</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">{stats.active}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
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
              <DollarSign className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Avg Revenue</p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mt-1">
                {formatCurrency(stats.avgRevenue)}
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Enterprise</p>
              <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">{stats.enterprise}</p>
            </div>
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg">
              <Building className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
            <option value="suspended">Suspended</option>
          </select>

          <select
            value={filterTier}
            onChange={(e) => setFilterTier(e.target.value)}
            className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white"
          >
            <option value="all">All Tiers</option>
            <option value="Enterprise">Enterprise</option>
            <option value="Premium">Premium</option>
            <option value="Standard">Standard</option>
            <option value="Basic">Basic</option>
          </select>

          <button
            onClick={loadClients}
            className="flex items-center justify-center space-x-2 px-4 py-2 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors"
          >
            <Download className="w-5 h-5" />
            <span>Export</span>
          </button>
        </div>
      </Card>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredClients.map((client) => (
          <Card key={client.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center">
                  <Building className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    {client.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {client.id} • {client.industry}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(client.status)}`}>
                      {client.status.toUpperCase()}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getTierColor(client.tier)}`}>
                      {client.tier}
                    </span>
                    <div className="flex items-center">
                      {Array.from({ length: client.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex space-x-1">
                <button
                  onClick={() => setSelectedClient(client)}
                  className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg"
                >
                  <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </button>
                <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg">
                  <Edit className="w-4 h-4 text-green-600 dark:text-green-400" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-neutral-400" />
                <span className="text-sm text-neutral-900 dark:text-white truncate">{client.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-neutral-400" />
                <span className="text-sm text-neutral-900 dark:text-white">{client.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-neutral-400" />
                <span className="text-sm text-neutral-900 dark:text-white">{client.country}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-neutral-400" />
                <span className="text-sm text-neutral-900 dark:text-white">
                  Since {client.joinDate.toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="border-t border-neutral-200 dark:border-neutral-700 pt-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Revenue</p>
                  <p className="text-lg font-semibold text-neutral-900 dark:text-white">
                    {formatCurrency(client.totalRevenue)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Invoices</p>
                  <p className="text-lg font-semibold text-neutral-900 dark:text-white">
                    {client.totalInvoices}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Avg Pay</p>
                  <p className="text-lg font-semibold text-neutral-900 dark:text-white">
                    {client.avgPaymentTime}d
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Client Detail Modal */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {selectedClient.name}
                  </h2>
                  <p className="text-neutral-600 dark:text-neutral-400 mt-1">
                    Client ID: {selectedClient.id}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedClient(null)}
                  className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg"
                >
                  <XCircle className="w-6 h-6 text-neutral-500" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-4">
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Contact Person</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.contactPerson}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Email</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Phone</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Address</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.address}</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.country}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-4">
                    Business Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Industry</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.industry}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Tier</p>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getTierColor(selectedClient.tier)}`}>
                        {selectedClient.tier}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Tax ID</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.taxId}</p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Employees</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.employees.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-4">
                    Financial Overview
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Total Revenue</p>
                      <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                        {formatCurrency(selectedClient.totalRevenue)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Outstanding Balance</p>
                      <p className="text-lg font-semibold text-orange-600 dark:text-orange-400">
                        {formatCurrency(selectedClient.outstandingBalance)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Credit Limit</p>
                      <p className="text-sm text-neutral-900 dark:text-white">
                        {formatCurrency(selectedClient.creditLimit)}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-4">
                    Invoice Statistics
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Total Invoices</p>
                      <p className="text-lg font-semibold text-neutral-900 dark:text-white">
                        {selectedClient.totalInvoices}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">Paid</p>
                        <p className="text-sm text-green-600 dark:text-green-400">{selectedClient.paidInvoices}</p>
                      </div>
                      <div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">Pending</p>
                        <p className="text-sm text-yellow-600 dark:text-yellow-400">{selectedClient.pendingInvoices}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">Avg Payment Time</p>
                      <p className="text-sm text-neutral-900 dark:text-white">{selectedClient.avgPaymentTime} days</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                <button className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors flex items-center justify-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>View Invoices</span>
                </button>
                <button className="flex-1 px-4 py-2 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 text-neutral-900 dark:text-white rounded-lg transition-colors flex items-center justify-center space-x-2">
                  <Edit className="w-5 h-5" />
                  <span>Edit Client</span>
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ClientManagement;
