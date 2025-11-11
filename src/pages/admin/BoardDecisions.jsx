import React, { useState, useMemo } from 'react';
import { 
  Users,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Calendar,
  Clock,
  Vote,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Download,
  Upload,
  Eye,
  ChevronDown,
  ChevronRight,
  User,
  Hash,
  Tag
} from 'lucide-react';
import Card from '../../components/Card';

const BoardDecisions = () => {
  const [decisions, setDecisions] = useState([
    {
      id: 1,
      title: 'Platform Security Enhancement Initiative',
      description: 'Implementation of advanced security measures including biometric authentication and enhanced encryption protocols for sensitive data protection.',
      proposedBy: 'Adebayo Johnson',
      proposedDate: '2024-11-01T09:00:00Z',
      meetingDate: '2024-11-08T14:00:00Z',
      decisionDate: '2024-11-08T16:30:00Z',
      status: 'approved',
      priority: 'high',
      category: 'security',
      votingResults: {
        for: 8,
        against: 0,
        abstain: 1
      },
      implementation: {
        startDate: '2024-11-15T00:00:00Z',
        expectedCompletion: '2024-12-31T23:59:59Z',
        assignedTo: 'IT Security Team',
        progress: 25,
        status: 'in-progress'
      },
      compliance: ['NDPA', 'NITDA', 'ISO 27001'],
      documents: [
        { name: 'Security_Enhancement_Proposal.pdf', size: '2.4 MB' },
        { name: 'Budget_Analysis.xlsx', size: '854 KB' },
        { name: 'Implementation_Timeline.pdf', size: '1.2 MB' }
      ],
      notes: 'Unanimous support with one abstention. Implementation to begin immediately after budget approval.',
      tags: ['security', 'compliance', 'infrastructure']
    },
    {
      id: 2,
      title: 'Tax Computation Algorithm Update',
      description: 'Update to the automated tax computation system to comply with new FIRS regulations and improve accuracy of WHT calculations.',
      proposedBy: 'Fatima Abdullahi',
      proposedDate: '2024-10-25T10:30:00Z',
      meetingDate: '2024-11-01T14:00:00Z',
      decisionDate: '2024-11-01T15:45:00Z',
      status: 'approved',
      priority: 'high',
      category: 'tax',
      votingResults: {
        for: 9,
        against: 0,
        abstain: 0
      },
      implementation: {
        startDate: '2024-11-02T00:00:00Z',
        expectedCompletion: '2024-11-30T23:59:59Z',
        assignedTo: 'Tax Engine Team',
        progress: 75,
        status: 'in-progress'
      },
      compliance: ['FIRS', 'Nigerian Tax Law'],
      documents: [
        { name: 'FIRS_Regulation_Update.pdf', size: '3.1 MB' },
        { name: 'Algorithm_Specifications.pdf', size: '2.8 MB' }
      ],
      notes: 'Approved unanimously. Critical for Q4 2024 compliance requirements.',
      tags: ['tax', 'algorithm', 'compliance', 'firs']
    },
    {
      id: 3,
      title: 'Data Retention Policy Review',
      description: 'Comprehensive review and update of data retention policies to align with NDPA requirements and international best practices.',
      proposedBy: 'Amina Yusuf',
      proposedDate: '2024-10-20T08:15:00Z',
      meetingDate: '2024-10-28T10:00:00Z',
      decisionDate: null,
      status: 'pending',
      priority: 'medium',
      category: 'compliance',
      votingResults: null,
      implementation: null,
      compliance: ['NDPA', 'GDPR'],
      documents: [
        { name: 'Current_Data_Retention_Policy.pdf', size: '1.5 MB' },
        { name: 'NDPA_Requirements_Analysis.pdf', size: '2.2 MB' }
      ],
      notes: 'Scheduled for discussion in next board meeting.',
      tags: ['data-retention', 'compliance', 'ndpa']
    },
    {
      id: 4,
      title: 'User Interface Modernization Project',
      description: 'Complete overhaul of the user interface to improve user experience, accessibility, and mobile responsiveness.',
      proposedBy: 'Chinedu Okafor',
      proposedDate: '2024-10-15T16:20:00Z',
      meetingDate: '2024-10-22T14:00:00Z',
      decisionDate: '2024-10-22T17:00:00Z',
      status: 'rejected',
      priority: 'low',
      category: 'development',
      votingResults: {
        for: 3,
        against: 5,
        abstain: 1
      },
      implementation: null,
      compliance: [],
      documents: [
        { name: 'UI_Mockups.pdf', size: '5.2 MB' },
        { name: 'Cost_Benefit_Analysis.xlsx', size: '1.1 MB' }
      ],
      notes: 'Rejected due to budget constraints and higher priority security initiatives.',
      tags: ['ui', 'modernization', 'user-experience']
    },
    {
      id: 5,
      title: 'Backup and Disaster Recovery Enhancement',
      description: 'Implement enhanced backup strategies and disaster recovery procedures to ensure business continuity.',
      proposedBy: 'Olumide Adeyemi',
      proposedDate: '2024-09-30T11:45:00Z',
      meetingDate: '2024-10-07T13:30:00Z',
      decisionDate: '2024-10-07T15:20:00Z',
      status: 'approved',
      priority: 'medium',
      category: 'infrastructure',
      votingResults: {
        for: 7,
        against: 1,
        abstain: 1
      },
      implementation: {
        startDate: '2024-10-10T00:00:00Z',
        expectedCompletion: '2024-12-15T23:59:59Z',
        assignedTo: 'Infrastructure Team',
        progress: 60,
        status: 'in-progress'
      },
      compliance: ['Business Continuity Standards'],
      documents: [
        { name: 'Disaster_Recovery_Plan.pdf', size: '3.8 MB' },
        { name: 'Backup_Strategy.pdf', size: '2.1 MB' }
      ],
      notes: 'Approved with minor revisions to timeline.',
      tags: ['backup', 'disaster-recovery', 'infrastructure']
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [expandedDecision, setExpandedDecision] = useState(null);

  const statusOptions = [
    { value: 'all', label: 'All Statuses', count: decisions.length },
    { value: 'pending', label: 'Pending', count: decisions.filter(d => d.status === 'pending').length },
    { value: 'approved', label: 'Approved', count: decisions.filter(d => d.status === 'approved').length },
    { value: 'rejected', label: 'Rejected', count: decisions.filter(d => d.status === 'rejected').length }
  ];

  const categories = ['security', 'tax', 'compliance', 'development', 'infrastructure'];
  const priorities = ['high', 'medium', 'low'];

  const filteredDecisions = useMemo(() => {
    return decisions.filter(decision => {
      const matchesSearch = !searchQuery || 
        decision.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        decision.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        decision.proposedBy.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || decision.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || decision.category === categoryFilter;
      const matchesPriority = priorityFilter === 'all' || decision.priority === priorityFilter;
      
      return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });
  }, [decisions, searchQuery, statusFilter, categoryFilter, priorityFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/20';
      case 'rejected':
        return 'text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-900/20';
      case 'pending':
        return 'text-yellow-700 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/20';
      default:
        return 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-900/20';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-900/20';
      case 'medium':
        return 'text-yellow-700 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/20';
      case 'low':
        return 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/20';
      default:
        return 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not scheduled';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getImplementationStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/20';
      case 'in-progress':
        return 'text-blue-700 bg-blue-100 dark:text-blue-300 dark:bg-blue-900/20';
      case 'delayed':
        return 'text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-900/20';
      default:
        return 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Board Decisions
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Track board decisions, voting results, and implementation progress
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Proposal
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Vote className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Decisions</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {decisions.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Approved</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {decisions.filter(d => d.status === 'approved').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Pending</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {decisions.filter(d => d.status === 'pending').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">In Progress</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {decisions.filter(d => d.implementation?.status === 'in-progress').length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search decisions by title, description, or proposer..."
              className="input-primary pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-primary"
          >
            {statusOptions.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label} ({status.count})
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input-primary"
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="input-primary"
          >
            <option value="all">All Priorities</option>
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {priority.charAt(0).toUpperCase() + priority.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Decisions List */}
      <div className="space-y-4">
        {filteredDecisions.map((decision) => (
          <Card key={decision.id} className="overflow-hidden">
            <div className="p-6">
              <div 
                className="flex items-start justify-between cursor-pointer"
                onClick={() => setExpandedDecision(expandedDecision === decision.id ? null : decision.id)}
              >
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    {getStatusIcon(decision.status)}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                        {decision.title}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-4 mb-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(decision.status)}`}>
                          {decision.status.charAt(0).toUpperCase() + decision.status.slice(1)}
                        </span>
                        
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(decision.priority)}`}>
                          {decision.priority.toUpperCase()}
                        </span>
                        
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                          {decision.category}
                        </span>
                      </div>

                      <p className="text-neutral-600 dark:text-neutral-400 mb-3 line-clamp-2">
                        {decision.description}
                      </p>

                      <div className="flex items-center gap-6 text-sm text-neutral-600 dark:text-neutral-400">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>Proposed by {decision.proposedBy}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Meeting: {formatDate(decision.meetingDate)}</span>
                        </div>
                        {decision.decisionDate && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>Decided: {formatDate(decision.decisionDate)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                <button className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg ml-4">
                  {expandedDecision === decision.id ? (
                    <ChevronDown className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                  )}
                </button>
              </div>

              {expandedDecision === decision.id && (
                <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700 space-y-6">
                  {/* Voting Results */}
                  {decision.votingResults && (
                    <div>
                      <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                        Voting Results
                      </h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <p className="text-2xl font-bold text-green-600">{decision.votingResults.for}</p>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">For</p>
                        </div>
                        <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                          <p className="text-2xl font-bold text-red-600">{decision.votingResults.against}</p>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">Against</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 dark:bg-gray-900/20 rounded-lg">
                          <p className="text-2xl font-bold text-gray-600">{decision.votingResults.abstain}</p>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">Abstain</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Implementation Progress */}
                  {decision.implementation && (
                    <div>
                      <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                        Implementation Progress
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-neutral-600 dark:text-neutral-400">Progress</span>
                          <span className="text-sm font-medium">{decision.implementation.progress}%</span>
                        </div>
                        <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${decision.implementation.progress}%` }}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                          <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Start Date</p>
                            <p className="font-medium">{formatDate(decision.implementation.startDate)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Expected Completion</p>
                            <p className="font-medium">{formatDate(decision.implementation.expectedCompletion)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">Assigned To</p>
                            <p className="font-medium">{decision.implementation.assignedTo}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-neutral-600 dark:text-neutral-400">Status:</span>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getImplementationStatusColor(decision.implementation.status)}`}>
                            {decision.implementation.status.replace('-', ' ').charAt(0).toUpperCase() + decision.implementation.status.replace('-', ' ').slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Compliance Requirements */}
                  {decision.compliance.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                        Compliance Requirements
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {decision.compliance.map((comp) => (
                          <span
                            key={comp}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Documents */}
                  {decision.documents.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                        Supporting Documents
                      </h4>
                      <div className="space-y-2">
                        {decision.documents.map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                            <div className="flex items-center gap-3">
                              <FileText className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                              <span className="font-medium text-neutral-900 dark:text-neutral-100">{doc.name}</span>
                              <span className="text-sm text-neutral-500 dark:text-neutral-500">{doc.size}</span>
                            </div>
                            <button className="btn-secondary btn-sm flex items-center gap-1">
                              <Download className="w-3 h-3" />
                              Download
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                      Tags
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {decision.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
                        >
                          <Hash className="w-3 h-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  {decision.notes && (
                    <div>
                      <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">
                        Notes
                      </h4>
                      <p className="text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800 p-3 rounded-lg">
                        {decision.notes}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filteredDecisions.length === 0 && (
        <Card className="p-12 text-center">
          <Vote className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
            No decisions found
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400">
            Try adjusting your search criteria or filters.
          </p>
        </Card>
      )}
    </div>
  );
};

export default BoardDecisions;