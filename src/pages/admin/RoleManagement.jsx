import React, { useState, useMemo } from 'react';
import { 
  Shield,
  Plus,
  Search,
  Edit,
  Trash2,
  Users,
  Key,
  Settings,
  Crown,
  Eye,
  EyeOff,
  Copy,
  AlertTriangle,
  Check,
  X,
  Download,
  Upload,
  UserCheck,
  Lock,
  Unlock
} from 'lucide-react';
import Card from '../../components/Card';

const RoleManagement = () => {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Super Admin',
      description: 'Full system access with all administrative privileges',
      userCount: 2,
      permissions: [
        'user_management',
        'role_management',
        'system_settings',
        'audit_access',
        'compliance_management',
        'tax_management',
        'invoice_management',
        'report_access',
        'backup_management'
      ],
      isSystem: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      color: 'red'
    },
    {
      id: 2,
      name: 'Tax Officer',
      description: 'Manage tax computations, compliance, and invoice processing',
      userCount: 8,
      permissions: [
        'tax_management',
        'invoice_management',
        'compliance_view',
        'report_access'
      ],
      isSystem: false,
      createdAt: '2024-02-15T08:30:00Z',
      updatedAt: '2024-03-10T14:20:00Z',
      color: 'blue'
    },
    {
      id: 3,
      name: 'Invoice Clerk',
      description: 'Create and edit invoices, basic invoice processing',
      userCount: 15,
      permissions: [
        'invoice_create',
        'invoice_edit',
        'invoice_view'
      ],
      isSystem: false,
      createdAt: '2024-02-20T10:15:00Z',
      updatedAt: '2024-04-05T16:45:00Z',
      color: 'green'
    },
    {
      id: 4,
      name: 'Compliance Officer',
      description: 'Monitor compliance, access audit reports, manage regulatory requirements',
      userCount: 5,
      permissions: [
        'compliance_management',
        'audit_access',
        'report_access',
        'policy_management'
      ],
      isSystem: false,
      createdAt: '2024-03-01T09:00:00Z',
      updatedAt: '2024-05-15T11:30:00Z',
      color: 'purple'
    },
    {
      id: 5,
      name: 'Auditor',
      description: 'Read-only access to audit trails, compliance reports, and system logs',
      userCount: 3,
      permissions: [
        'audit_access',
        'report_access',
        'compliance_view'
      ],
      isSystem: false,
      createdAt: '2024-03-15T14:20:00Z',
      updatedAt: '2024-06-01T08:15:00Z',
      color: 'orange'
    },
    {
      id: 6,
      name: 'Viewer',
      description: 'Read-only access to basic system information and reports',
      userCount: 12,
      permissions: [
        'view_only'
      ],
      isSystem: false,
      createdAt: '2024-04-01T16:45:00Z',
      updatedAt: '2024-04-01T16:45:00Z',
      color: 'gray'
    }
  ]);

  const [permissions] = useState([
    { id: 'user_management', name: 'User Management', category: 'Administration', description: 'Create, edit, and delete user accounts' },
    { id: 'role_management', name: 'Role Management', category: 'Administration', description: 'Manage roles and permissions' },
    { id: 'system_settings', name: 'System Settings', category: 'Administration', description: 'Configure system-wide settings' },
    { id: 'audit_access', name: 'Audit Access', category: 'Compliance', description: 'View audit trails and logs' },
    { id: 'compliance_management', name: 'Compliance Management', category: 'Compliance', description: 'Manage compliance frameworks and policies' },
    { id: 'compliance_view', name: 'Compliance View', category: 'Compliance', description: 'View compliance status and reports' },
    { id: 'tax_management', name: 'Tax Management', category: 'Tax', description: 'Manage tax rates and computations' },
    { id: 'invoice_management', name: 'Invoice Management', category: 'Invoice', description: 'Full invoice management capabilities' },
    { id: 'invoice_create', name: 'Invoice Create', category: 'Invoice', description: 'Create new invoices' },
    { id: 'invoice_edit', name: 'Invoice Edit', category: 'Invoice', description: 'Edit existing invoices' },
    { id: 'invoice_view', name: 'Invoice View', category: 'Invoice', description: 'View invoices' },
    { id: 'report_access', name: 'Report Access', category: 'Reporting', description: 'Access and generate reports' },
    { id: 'backup_management', name: 'Backup Management', category: 'System', description: 'Manage system backups' },
    { id: 'policy_management', name: 'Policy Management', category: 'Compliance', description: 'Manage organizational policies' },
    { id: 'view_only', name: 'View Only', category: 'Basic', description: 'Read-only access to basic information' }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState(null);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);

  const permissionCategories = [...new Set(permissions.map(p => p.category))];

  const filteredRoles = useMemo(() => {
    return roles.filter(role => 
      !searchQuery || 
      role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [roles, searchQuery]);

  const getRoleColor = (color) => {
    const colors = {
      red: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
      blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
      green: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
      purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
      orange: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300',
      gray: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    };
    return colors[color] || colors.gray;
  };

  const handleRoleAction = (action, roleId) => {
    console.log(`${action} role ${roleId}`);
    // Implement role actions
  };

  const getPermissionsByCategory = (rolePermissions) => {
    const categorized = {};
    permissions.forEach(permission => {
      if (rolePermissions.includes(permission.id)) {
        if (!categorized[permission.category]) {
          categorized[permission.category] = [];
        }
        categorized[permission.category].push(permission);
      }
    });
    return categorized;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Role Management
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Manage user roles and permissions across the system
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Roles
          </button>
          <button 
            className="btn-primary flex items-center gap-2"
            onClick={() => {
              setEditingRole(null);
              setShowRoleModal(true);
            }}
          >
            <Plus className="w-4 h-4" />
            Create Role
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Roles</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {roles.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Assigned Users</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {roles.reduce((sum, role) => sum + role.userCount, 0)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Key className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Permissions</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {permissions.length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <Crown className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">System Roles</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                {roles.filter(role => role.isSystem).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="p-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search roles by name or description..."
              className="input-primary pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowPermissionModal(true)}
            className="btn-secondary flex items-center gap-2"
          >
            <Key className="w-4 h-4" />
            View All Permissions
          </button>
        </div>
      </Card>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRoles.map((role) => (
          <Card key={role.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${getRoleColor(role.color)}`}>
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                    {role.name}
                    {role.isSystem && (
                      <Crown className="w-4 h-4 text-yellow-600" title="System Role" />
                    )}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {role.userCount} users assigned
                  </p>
                </div>
              </div>
              
              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setSelectedRole(role);
                    setShowPermissionModal(true);
                  }}
                  className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                  title="View Permissions"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setEditingRole(role);
                    setShowRoleModal(true);
                  }}
                  className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                  title="Edit Role"
                  disabled={role.isSystem}
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleRoleAction('delete', role.id)}
                  className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  title="Delete Role"
                  disabled={role.isSystem || role.userCount > 0}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
              {role.description}
            </p>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600 dark:text-neutral-400">Permissions</span>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {role.permissions.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-1">
                {Object.entries(getPermissionsByCategory(role.permissions)).map(([category, perms]) => (
                  <span
                    key={category}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
                    title={`${perms.length} ${category} permissions`}
                  >
                    {category} ({perms.length})
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-500">
                  <span>Created: {new Date(role.createdAt).toLocaleDateString()}</span>
                  <span>Updated: {new Date(role.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredRoles.length === 0 && (
        <Card className="p-12 text-center">
          <Shield className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
            No roles found
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400">
            Try adjusting your search terms or create a new role.
          </p>
        </Card>
      )}

      {/* Permission Details Modal */}
      {showPermissionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-700">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                {selectedRole ? `${selectedRole.name} Permissions` : 'All System Permissions'}
              </h3>
              <button
                onClick={() => {
                  setShowPermissionModal(false);
                  setSelectedRole(null);
                }}
                className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              {permissionCategories.map((category) => (
                <div key={category} className="mb-6">
                  <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3 flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    {category}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {permissions
                      .filter(p => p.category === category)
                      .map((permission) => {
                        const hasPermission = !selectedRole || selectedRole.permissions.includes(permission.id);
                        return (
                          <div
                            key={permission.id}
                            className={`p-3 border rounded-lg ${
                              hasPermission
                                ? 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20'
                                : 'border-neutral-200 dark:border-neutral-700'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h5 className="font-medium text-neutral-900 dark:text-neutral-100">
                                    {permission.name}
                                  </h5>
                                  {hasPermission && (
                                    <Check className="w-4 h-4 text-green-600" />
                                  )}
                                </div>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                                  {permission.description}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 p-6 border-t border-neutral-200 dark:border-neutral-700">
              <button
                onClick={() => {
                  setShowPermissionModal(false);
                  setSelectedRole(null);
                }}
                className="btn-secondary"
              >
                Close
              </button>
              {selectedRole && (
                <button
                  onClick={() => {
                    setEditingRole(selectedRole);
                    setShowPermissionModal(false);
                    setShowRoleModal(true);
                  }}
                  className="btn-primary"
                >
                  Edit Role
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleManagement;