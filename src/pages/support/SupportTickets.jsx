import React, { useState, useEffect } from 'react';
import { 
  Ticket,
  Clock,
  AlertCircle,
  CheckCircle,
  User,
  Calendar,
  Filter,
  Search,
  Plus,
  Eye,
  MessageSquare,
  RefreshCw,
  Download,
  Tag,
  Flag,
  Users,
  TrendingUp,
  Target,
  Activity
} from 'lucide-react';
import Card from '../../components/Card';

const SupportTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadTickets();
    loadStats();
  }, [selectedFilter, selectedPriority, selectedStatus]);

  const loadTickets = async () => {
    setLoading(true);
    try {
      // Mock support service - would be replaced with real service
      const mockTickets = generateMockTickets();
      const filteredTickets = filterTickets(mockTickets);
      setTickets(filteredTickets);
    } catch (error) {
      console.error('Failed to load tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const mockStats = {
        totalTickets: 1247,
        openTickets: 156,
        resolvedTickets: 1091,
        avgResponseTime: '2.4 hours',
        avgResolutionTime: '18.7 hours',
        customerSatisfaction: 4.6,
        slaCompliance: 94.2,
        agentUtilization: 87.5
      };
      setStats(mockStats);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const generateMockTickets = () => {
    const categories = ['Technical Issue', 'Account Access', 'Billing Question', 'Feature Request', 'Bug Report', 'Compliance Query'];
    const priorities = ['low', 'medium', 'high', 'critical'];
    const statuses = ['open', 'in-progress', 'pending', 'resolved', 'closed'];
    const agents = ['Sarah Johnson', 'Michael Chen', 'Emily Rodriguez', 'David Kim', 'Lisa Thompson'];

    return Array.from({ length: 50 }, (_, i) => ({
      id: `TICK-${String(i + 1).padStart(4, '0')}`,
      subject: `${categories[Math.floor(Math.random() * categories.length)]} - Issue #${i + 1}`,
      description: 'User experiencing difficulties with invoice processing and tax computation system.',
      category: categories[Math.floor(Math.random() * categories.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      customer: {
        name: `Customer ${i + 1}`,
        email: `customer${i + 1}@example.com`,
        company: `Company ${Math.floor(Math.random() * 100) + 1} Ltd`
      },
      assignedAgent: Math.random() > 0.3 ? agents[Math.floor(Math.random() * agents.length)] : null,
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      responseTime: Math.random() * 48, // hours
      resolutionTime: Math.random() * 72, // hours
      tags: ['invoice', 'tax', 'system'].slice(0, Math.floor(Math.random() * 3) + 1),
      lastResponse: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
      slaStatus: Math.random() > 0.1 ? 'within-sla' : 'breached',
      customerSatisfaction: Math.random() > 0.2 ? Math.floor(Math.random() * 2) + 4 : Math.floor(Math.random() * 3) + 1
    }));
  };

  const filterTickets = (allTickets) => {
    return allTickets.filter(ticket => {
      const matchesFilter = selectedFilter === 'all' || 
        (selectedFilter === 'my-tickets' && ticket.assignedAgent) ||
        (selectedFilter === 'unassigned' && !ticket.assignedAgent) ||
        (selectedFilter === 'sla-breach' && ticket.slaStatus === 'breached');
      
      const matchesPriority = selectedPriority === 'all' || ticket.priority === selectedPriority;
      const matchesStatus = selectedStatus === 'all' || ticket.status === selectedStatus;
      const matchesSearch = !searchQuery || 
        ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesFilter && matchesPriority && matchesStatus && matchesSearch;
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'resolved':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'closed':
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
      default:
        return 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200';
    }
  };

  const getSlaStatusColor = (slaStatus) => {
    return slaStatus === 'within-sla' 
      ? 'text-green-600 dark:text-green-400' 
      : 'text-red-600 dark:text-red-400';
  };

  const formatTimeAgo = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Ticket className="w-6 h-6 text-primary-600 animate-pulse" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading support tickets...</span>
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
            Support Tickets
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Helpdesk management with priorities and SLA tracking
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Ticket
          </button>
          
          <button 
            onClick={loadTickets}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Support Statistics */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                <Ticket className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {stats.totalTickets}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  Total Tickets
                </div>
                <div className="text-xs text-blue-600 dark:text-blue-400">
                  {stats.openTickets} open
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {stats.avgResponseTime}
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  Avg Response Time
                </div>
                <div className="text-xs text-green-600 dark:text-green-400">
                  Target: 4 hours
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {stats.slaCompliance}%
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  SLA Compliance
                </div>
                <div className="text-xs text-yellow-600 dark:text-yellow-400">
                  Target: 95%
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
                  {stats.customerSatisfaction}/5
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  Customer Satisfaction
                </div>
                <div className="text-xs text-purple-600 dark:text-purple-400">
                  Last 30 days
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tickets..."
                className="input-primary pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <select
              className="input-primary"
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
            >
              <option value="all">All Tickets</option>
              <option value="my-tickets">My Tickets</option>
              <option value="unassigned">Unassigned</option>
              <option value="sla-breach">SLA Breach</option>
            </select>
            
            <select
              className="input-primary"
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
            >
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            
            <select
              className="input-primary"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Tickets List */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-700">
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Ticket
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Customer
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Priority
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Status
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Assigned Agent
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  SLA Status
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Last Updated
                </th>
                <th className="text-left py-3 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        {ticket.id}
                      </div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xs truncate">
                        {ticket.subject}
                      </div>
                      <div className="flex gap-1 mt-1">
                        {ticket.tags.map((tag) => (
                          <span key={tag} className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        {ticket.customer.name}
                      </div>
                      <div className="text-sm text-neutral-600 dark:text-neutral-400">
                        {ticket.customer.company}
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-500">
                        {ticket.customer.email}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                      {ticket.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {ticket.assignedAgent ? (
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-neutral-600" />
                        <span className="text-sm text-neutral-900 dark:text-neutral-100">
                          {ticket.assignedAgent}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-neutral-500 dark:text-neutral-500">
                        Unassigned
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`text-sm font-medium ${getSlaStatusColor(ticket.slaStatus)}`}>
                      {ticket.slaStatus === 'within-sla' ? 'Within SLA' : 'SLA Breached'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {formatTimeAgo(ticket.updatedAt)}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-blue-600 hover:text-blue-700">
                        <MessageSquare className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {tickets.length === 0 && (
          <div className="text-center py-12">
            <Ticket className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
              No tickets found
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Try adjusting your filters or search criteria.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default SupportTickets;