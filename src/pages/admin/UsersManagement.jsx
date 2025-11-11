import React, { useState, useMemo } from 'react';
import { 
  Users,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Shield,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Eye,
  EyeOff,
  UserPlus,
  Download,
  Upload,
  MoreVertical,
  AlertTriangle,
  Check,
  X,
  Activity,
  Clock,
  Building,
  Globe
} from 'lucide-react';
import Card from '../../components/Card';

const UserManagement = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Adebayo Johnson',
      email: 'adebayo.johnson@company.com',
      phone: '+234 803 123 4567',
      role: 'Super Admin',
      department: 'IT Administration',
      status: 'active',
      lastLogin: '2024-11-15T10:30:00Z',
      createdAt: '2024-01-15T08:00:00Z',
      location: 'Lagos, Nigeria',
      permissions: ['all'],
      avatar: null,
      twoFactorEnabled: true,
      loginAttempts: 0,
      accountLocked: false
    },
    {
      id: 2,
      name: 'Fatima Abdullahi',
      email: 'fatima.abdullahi@company.com',
      phone: '+234 806 987 6543',
      role: 'Tax Officer',
      department: 'Tax & Compliance',
      status: 'active',
      lastLogin: '2024-11-15T09:15:00Z',
      createdAt: '2024-02-10T10:30:00Z',
      location: 'Abuja, Nigeria',
      permissions: ['tax_management', 'invoice_review'],
      avatar: null,
      twoFactorEnabled: true,
      loginAttempts: 0,
      accountLocked: false
    },
    {
      id: 3,
      name: 'Chinedu Okafor',
      email: 'chinedu.okafor@company.com',
      phone: '+234 805 456 7890',
      role: 'Invoice Clerk',
      department: 'Invoice Processing',
      status: 'active',
      lastLogin: '2024-11-14T16:45:00Z',
      createdAt: '2024-03-05T14:20:00Z',
      location: 'Port Harcourt, Nigeria',
      permissions: ['invoice_create', 'invoice_edit'],
      avatar: null,
      twoFactorEnabled: false,
      loginAttempts: 0,
      accountLocked: false
    },
    {
      id: 4,
      name: 'Amina Yusuf',
      email: 'amina.yusuf@company.com',
      phone: '+234 807 234 5678',
      role: 'Compliance Officer',
      department: 'Legal & Compliance',
      status: 'suspended',
      lastLogin: '2024-11-10T11:20:00Z',
      createdAt: '2024-04-12T09:15:00Z',
      location: 'Kano, Nigeria',
      permissions: ['compliance_view', 'audit_access'],
      avatar: null,
      twoFactorEnabled: true,
      loginAttempts: 3,
      accountLocked: true
    },
    {
      id: 5,
      name: 'Olumide Adeyemi',
      email: 'olumide.adeyemi@company.com',
      phone: '+234 808 345 6789',
      role: 'Viewer',
      department: 'Finance',
      status: 'inactive',
      lastLogin: '2024-10-28T14:30:00Z',
      createdAt: '2024-05-20T11:45:00Z',
      location: 'Ibadan, Nigeria',
      permissions: ['view_only'],
      avatar: null,
      twoFactorEnabled: false,
      loginAttempts: 0,
      accountLocked: false
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState(new Set());
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetails, setShowUserDetails] = useState(false);

  const roles = [
    'Super Admin',
    'Tax Officer', 
    'Invoice Clerk',
    'Compliance Officer',
    'Viewer',
    'Auditor'
  ];

  const departments = [
    'IT Administration',
    'Tax & Compliance',
    'Invoice Processing',
    'Legal & Compliance',
    'Finance',
    'Operations'
  ];

  const statusOptions = [
    { value: 'all', label: 'All Statuses', count: users.length },
    { value: 'active', label: 'Active', count: users.filter(u => u.status === 'active').length },
    { value: 'inactive', label: 'Inactive', count: users.filter(u => u.status === 'inactive').length },
    { value: 'suspended', label: 'Suspended', count: users.filter(u => u.status === 'suspended').length }
  ];

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = !searchQuery || 
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.department.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      
      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [users, searchQuery, statusFilter, roleFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-900/20';
      case 'inactive':
        return 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-900/20';
      case 'suspended':
        return 'text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-900/20';
      default:
        return 'text-gray-700 bg-gray-100 dark:text-gray-300 dark:bg-gray-900/20';
    }
  };

  const handleUserAction = (action, userId) => {
    console.log(`${action} user ${userId}`);
    // Implement user actions
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk ${action} for users:`, Array.from(selectedUsers));
    // Implement bulk actions
  };

  const formatLastLogin = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            User Management
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Manage user accounts, roles, and permissions
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Import Users
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button 
            className="btn-primary flex items-center gap-2"
            onClick={() => setShowCreateModal(true)}
          >
            <UserPlus className="w-4 h-4" />
            Add User
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Users</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {users.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Activity className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Active Users</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {users.filter(u => u.status === 'active').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <Shield className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">2FA Enabled</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {users.filter(u => u.twoFactorEnabled).length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Locked Accounts</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {users.filter(u => u.accountLocked).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users by name, email, or department..."
              className="input-primary pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Status Filter */}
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

          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="input-primary"
          >
            <option value="all">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Bulk Actions */}
        {selectedUsers.size > 0 && (
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700 dark:text-blue-300">
                {selectedUsers.size} user(s) selected
              </span>
              <div className="flex gap-2">
                <button 
                  className="btn-secondary btn-sm"
                  onClick={() => handleBulkAction('activate')}
                >
                  Activate
                </button>
                <button 
                  className="btn-secondary btn-sm"
                  onClick={() => handleBulkAction('deactivate')}
                >
                  Deactivate
                </button>
                <button 
                  className="btn-secondary btn-sm text-red-600"
                  onClick={() => handleBulkAction('delete')}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Users Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    className="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedUsers(new Set(filteredUsers.map(u => u.id)));
                      } else {
                        setSelectedUsers(new Set());
                      }
                    }}
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Role & Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Last Login
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Security
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
              {filteredUsers.map((user) => (
                <tr 
                  key={user.id}
                  className="hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                >
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      className="checkbox"
                      checked={selectedUsers.has(user.id)}
                      onChange={(e) => {
                        const newSelected = new Set(selectedUsers);
                        if (e.target.checked) {
                          newSelected.add(user.id);
                        } else {
                          newSelected.delete(user.id);
                        }
                        setSelectedUsers(newSelected);
                      }}
                    />
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900 dark:text-neutral-100">
                          {user.name}
                        </p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {user.email}
                        </p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {user.location}
                        </p>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-neutral-900 dark:text-neutral-100">
                        {user.role}
                      </p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                        <Building className="w-3 h-3" />
                        {user.department}
                      </p>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                    {user.accountLocked && (
                      <div className="flex items-center gap-1 mt-1 text-xs text-red-600">
                        <AlertTriangle className="w-3 h-3" />
                        Locked
                      </div>
                    )}
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400">
                      <Clock className="w-3 h-3" />
                      {formatLastLogin(user.lastLogin)}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {user.twoFactorEnabled ? (
                        <div className="flex items-center gap-1 text-green-600">
                          <Shield className="w-3 h-3" />
                          <span className="text-xs">2FA</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-yellow-600">
                          <AlertTriangle className="w-3 h-3" />
                          <span className="text-xs">No 2FA</span>
                        </div>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setSelectedUser(user);
                          setShowUserDetails(true);
                        }}
                        className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleUserAction('edit', user.id)}
                        className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                        title="Edit User"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleUserAction('delete', user.id)}
                        className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
              No users found
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Try adjusting your search criteria or filters.
            </p>
          </div>
        )}
      </Card>

      {/* User Details Modal */}
      {showUserDetails && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-700">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                User Details
              </h3>
              <button
                onClick={() => setShowUserDetails(false)}
                className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* User Profile */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/20 rounded-full flex items-center justify-center">
                  <span className="text-xl font-medium text-primary-700 dark:text-primary-300">
                    {selectedUser.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    {selectedUser.name}
                  </h4>
                  <p className="text-neutral-600 dark:text-neutral-400">{selectedUser.role}</p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-500">{selectedUser.department}</p>
                </div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedUser.status)}`}>
                  {selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1)}
                </span>
              </div>

              {/* Contact Information */}
              <div>
                <h5 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">Contact Information</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Mail className="w-4 h-4" />
                    <span>{selectedUser.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Phone className="w-4 h-4" />
                    <span>{selectedUser.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedUser.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Building className="w-4 h-4" />
                    <span>{selectedUser.department}</span>
                  </div>
                </div>
              </div>

              {/* Security Information */}
              <div>
                <h5 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">Security</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Shield className={`w-4 h-4 ${selectedUser.twoFactorEnabled ? 'text-green-600' : 'text-yellow-600'}`} />
                    <span className="text-neutral-600 dark:text-neutral-400">
                      2FA: {selectedUser.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedUser.accountLocked ? (
                      <>
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <span className="text-red-600">Account Locked</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-green-600">Account Active</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Activity Information */}
              <div>
                <h5 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">Activity</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Clock className="w-4 h-4" />
                    <span>Last Login: {formatLastLogin(selectedUser.lastLogin)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Calendar className="w-4 h-4" />
                    <span>Joined: {new Date(selectedUser.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <h5 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">Permissions</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.permissions.map((permission) => (
                    <span
                      key={permission}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
                    >
                      {permission.replace('_', ' ').charAt(0).toUpperCase() + permission.replace('_', ' ').slice(1)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t border-neutral-200 dark:border-neutral-700">
              <button
                onClick={() => setShowUserDetails(false)}
                className="btn-secondary"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleUserAction('edit', selectedUser.id);
                  setShowUserDetails(false);
                }}
                className="btn-primary"
              >
                Edit User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;