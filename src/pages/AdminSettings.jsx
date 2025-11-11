import React, { useState, useEffect } from 'react';
import { 
  Settings,
  Users,
  Shield,
  Database,
  Bell,
  Globe,
  Key,
  Download,
  Upload,
  Save,
  AlertTriangle,
  CheckCircle,
  Clock,
  Trash2,
  Plus,
  Edit3,
  Eye,
  EyeOff
} from 'lucide-react';
import Card from '../components/Card';
import Table from '../components/Table';
import Modal from '../components/Modal';
import RoleBadge from '../components/RoleBadge';
import PolicyUploader from '../components/PolicyUploader';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [settings, setSettings] = useState({});
  const [users, setUsers] = useState([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data loading
    const mockSettings = {
      system: {
        siteName: 'Nigeria APP Platform',
        siteUrl: 'https://app.einvoice.gov.ng',
        timeZone: 'Africa/Lagos',
        language: 'en',
        maxFileSize: '10MB',
        sessionTimeout: '30',
        backupFrequency: 'daily',
        maintenanceMode: false
      },
      security: {
        passwordMinLength: 8,
        passwordRequireSpecial: true,
        passwordRequireNumbers: true,
        passwordRequireUppercase: true,
        mfaRequired: true,
        loginAttempts: 3,
        lockoutDuration: 15,
        sessionEncryption: true,
        apiRateLimit: 1000
      },
      notifications: {
        emailEnabled: true,
        smsEnabled: false,
        complianceAlerts: true,
        securityAlerts: true,
        systemAlerts: true,
        reportSchedule: 'weekly'
      },
      compliance: {
        ndpcEnabled: true,
        nitdaEnabled: true,
        iso27001Enabled: true,
        gdprEnabled: true,
        auditRetention: '7 years',
        dataRetention: '10 years',
        automaticBackups: true
      }
    };

    const mockUsers = [
      {
        id: 'user-001',
        name: 'John Doe',
        email: 'john.doe@company.com',
        role: 'admin',
        status: 'active',
        lastLogin: '2024-11-05T10:30:00Z',
        createdAt: '2024-01-15T08:00:00Z',
        permissions: ['all'],
        mfaEnabled: true,
        loginAttempts: 0
      },
      {
        id: 'user-002',
        name: 'Jane Smith',
        email: 'jane.smith@company.com',
        role: 'compliance_officer',
        status: 'active',
        lastLogin: '2024-11-05T09:15:00Z',
        createdAt: '2024-02-01T10:30:00Z',
        permissions: ['compliance:read', 'compliance:write', 'reports:read'],
        mfaEnabled: true,
        loginAttempts: 0
      },
      {
        id: 'user-003',
        name: 'Bob Wilson',
        email: 'bob.wilson@company.com',
        role: 'operator',
        status: 'active',
        lastLogin: '2024-11-04T16:45:00Z',
        createdAt: '2024-03-10T14:20:00Z',
        permissions: ['invoices:read', 'invoices:write'],
        mfaEnabled: false,
        loginAttempts: 1
      },
      {
        id: 'user-004',
        name: 'Alice Brown',
        email: 'alice.brown@company.com',
        role: 'viewer',
        status: 'inactive',
        lastLogin: '2024-10-28T11:30:00Z',
        createdAt: '2024-04-05T09:00:00Z',
        permissions: ['invoices:read', 'reports:read'],
        mfaEnabled: false,
        loginAttempts: 0
      }
    ];

    setTimeout(() => {
      setSettings(mockSettings);
      setUsers(mockUsers);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSettingChange = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const saveSettings = () => {
    // Simulate saving settings
    console.log('Saving settings:', settings);
    // Show success message
  };

  const userColumns = [
    {
      key: 'name',
      label: 'User',
      render: (value, row) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-neutral-100">
            {value}
          </div>
          <div className="text-sm text-neutral-500 dark:text-neutral-400">
            {row.email}
          </div>
        </div>
      )
    },
    {
      key: 'role',
      label: 'Role',
      render: (value) => <RoleBadge role={value} />
    },
    {
      key: 'status',
      label: 'Status',
      render: (value, row) => (
        <div>
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
            value === 'active' 
              ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
              : 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
          }`}>
            {value === 'active' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </span>
          {row.mfaEnabled && (
            <div className="text-xs text-green-600 dark:text-green-400 mt-1">
              <Shield className="w-3 h-3 inline mr-1" />
              MFA Enabled
            </div>
          )}
        </div>
      )
    },
    {
      key: 'lastLogin',
      label: 'Last Login',
      render: (value) => (
        <div className="text-sm text-neutral-900 dark:text-neutral-100">
          {new Date(value).toLocaleDateString()}
        </div>
      )
    },
    {
      key: 'loginAttempts',
      label: 'Login Attempts',
      render: (value) => (
        <div className={`text-center font-semibold ${
          value === 0 ? 'text-green-600 dark:text-green-400' :
          value < 3 ? 'text-yellow-600 dark:text-yellow-400' :
          'text-red-600 dark:text-red-400'
        }`}>
          {value}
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
              setSelectedUser(row);
              setShowUserModal(true);
            }}
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title="Edit User"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            title="Delete User"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  const tabs = [
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'system', label: 'System Settings', icon: Settings },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'compliance', label: 'Compliance', icon: Database },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Admin Settings
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Manage system configuration and user access
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Config
          </button>
          <button
            onClick={saveSettings}
            className="btn-primary flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-neutral-200 dark:border-neutral-700">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                User Management
              </h3>
              <button
                onClick={() => {
                  setSelectedUser(null);
                  setShowUserModal(true);
                }}
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add User
              </button>
            </div>
            <Table
              columns={userColumns}
              data={users}
              pagination={true}
              searchable={true}
            />
          </Card>
        </div>
      )}

      {activeTab === 'system' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              System Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Site Name
                </label>
                <input
                  type="text"
                  value={settings.system?.siteName || ''}
                  onChange={(e) => handleSettingChange('system', 'siteName', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Site URL
                </label>
                <input
                  type="url"
                  value={settings.system?.siteUrl || ''}
                  onChange={(e) => handleSettingChange('system', 'siteUrl', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Time Zone
                </label>
                <select
                  value={settings.system?.timeZone || ''}
                  onChange={(e) => handleSettingChange('system', 'timeZone', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                >
                  <option value="Africa/Lagos">Africa/Lagos</option>
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">America/New_York</option>
                  <option value="Europe/London">Europe/London</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Session Timeout (minutes)
                </label>
                <input
                  type="number"
                  min="5"
                  max="480"
                  value={settings.system?.sessionTimeout || ''}
                  onChange={(e) => handleSettingChange('system', 'sessionTimeout', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Max File Size
                </label>
                <select
                  value={settings.system?.maxFileSize || ''}
                  onChange={(e) => handleSettingChange('system', 'maxFileSize', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                >
                  <option value="5MB">5MB</option>
                  <option value="10MB">10MB</option>
                  <option value="25MB">25MB</option>
                  <option value="50MB">50MB</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="maintenanceMode"
                  checked={settings.system?.maintenanceMode || false}
                  onChange={(e) => handleSettingChange('system', 'maintenanceMode', e.target.checked)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                />
                <label htmlFor="maintenanceMode" className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                  Enable Maintenance Mode
                </label>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Security Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Minimum Password Length
                </label>
                <input
                  type="number"
                  min="6"
                  max="32"
                  value={settings.security?.passwordMinLength || ''}
                  onChange={(e) => handleSettingChange('security', 'passwordMinLength', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Max Login Attempts
                </label>
                <input
                  type="number"
                  min="3"
                  max="10"
                  value={settings.security?.loginAttempts || ''}
                  onChange={(e) => handleSettingChange('security', 'loginAttempts', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Lockout Duration (minutes)
                </label>
                <input
                  type="number"
                  min="5"
                  max="60"
                  value={settings.security?.lockoutDuration || ''}
                  onChange={(e) => handleSettingChange('security', 'lockoutDuration', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  API Rate Limit (requests/hour)
                </label>
                <input
                  type="number"
                  min="100"
                  max="10000"
                  value={settings.security?.apiRateLimit || ''}
                  onChange={(e) => handleSettingChange('security', 'apiRateLimit', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100">Password Requirements</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.security?.passwordRequireSpecial || false}
                    onChange={(e) => handleSettingChange('security', 'passwordRequireSpecial', e.target.checked)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                  />
                  <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                    Require special characters
                  </span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.security?.passwordRequireNumbers || false}
                    onChange={(e) => handleSettingChange('security', 'passwordRequireNumbers', e.target.checked)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                  />
                  <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                    Require numbers
                  </span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.security?.passwordRequireUppercase || false}
                    onChange={(e) => handleSettingChange('security', 'passwordRequireUppercase', e.target.checked)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                  />
                  <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                    Require uppercase letters
                  </span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.security?.mfaRequired || false}
                    onChange={(e) => handleSettingChange('security', 'mfaRequired', e.target.checked)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                  />
                  <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                    Require Multi-Factor Authentication
                  </span>
                </label>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'compliance' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Compliance Frameworks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.compliance?.ndpcEnabled || false}
                  onChange={(e) => handleSettingChange('compliance', 'ndpcEnabled', e.target.checked)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                />
                <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                  NDPC Guidelines
                </span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.compliance?.nitdaEnabled || false}
                  onChange={(e) => handleSettingChange('compliance', 'nitdaEnabled', e.target.checked)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                />
                <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                  NITDA Framework
                </span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.compliance?.iso27001Enabled || false}
                  onChange={(e) => handleSettingChange('compliance', 'iso27001Enabled', e.target.checked)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                />
                <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                  ISO 27001
                </span>
              </label>

              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.compliance?.gdprEnabled || false}
                  onChange={(e) => handleSettingChange('compliance', 'gdprEnabled', e.target.checked)}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                />
                <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                  GDPR
                </span>
              </label>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Audit Log Retention
                </label>
                <select
                  value={settings.compliance?.auditRetention || ''}
                  onChange={(e) => handleSettingChange('compliance', 'auditRetention', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                >
                  <option value="1 year">1 year</option>
                  <option value="3 years">3 years</option>
                  <option value="5 years">5 years</option>
                  <option value="7 years">7 years</option>
                  <option value="10 years">10 years</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Data Retention Period
                </label>
                <select
                  value={settings.compliance?.dataRetention || ''}
                  onChange={(e) => handleSettingChange('compliance', 'dataRetention', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                >
                  <option value="5 years">5 years</option>
                  <option value="7 years">7 years</option>
                  <option value="10 years">10 years</option>
                  <option value="indefinite">Indefinite</option>
                </select>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Policy Documents
            </h3>
            <PolicyUploader onUpload={(files) => console.log('Uploaded policies:', files)} />
          </Card>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Notification Settings
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">
                  Delivery Methods
                </h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={settings.notifications?.emailEnabled || false}
                      onChange={(e) => handleSettingChange('notifications', 'emailEnabled', e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                      Email Notifications
                    </span>
                  </label>

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={settings.notifications?.smsEnabled || false}
                      onChange={(e) => handleSettingChange('notifications', 'smsEnabled', e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                      SMS Notifications
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-3">
                  Alert Types
                </h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={settings.notifications?.complianceAlerts || false}
                      onChange={(e) => handleSettingChange('notifications', 'complianceAlerts', e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                      Compliance Alerts
                    </span>
                  </label>

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={settings.notifications?.securityAlerts || false}
                      onChange={(e) => handleSettingChange('notifications', 'securityAlerts', e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                      Security Alerts
                    </span>
                  </label>

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={settings.notifications?.systemAlerts || false}
                      onChange={(e) => handleSettingChange('notifications', 'systemAlerts', e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <span className="ml-2 text-sm text-neutral-700 dark:text-neutral-300">
                      System Alerts
                    </span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                  Report Schedule
                </label>
                <select
                  value={settings.notifications?.reportSchedule || ''}
                  onChange={(e) => handleSettingChange('notifications', 'reportSchedule', e.target.value)}
                  className="w-full max-w-xs px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                </select>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* User Modal */}
      <Modal
        isOpen={showUserModal}
        onClose={() => setShowUserModal(false)}
        title={selectedUser ? 'Edit User' : 'Create New User'}
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              defaultValue={selectedUser?.name || ''}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              defaultValue={selectedUser?.email || ''}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Role
            </label>
            <select
              defaultValue={selectedUser?.role || 'viewer'}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
            >
              <option value="admin">Administrator</option>
              <option value="compliance_officer">Compliance Officer</option>
              <option value="operator">Operator</option>
              <option value="viewer">Viewer</option>
            </select>
          </div>

          {!selectedUser && (
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Temporary Password
              </label>
              <div className="relative">
                <input
                  type={showPasswordChange ? 'text' : 'password'}
                  className="w-full px-3 py-2 pr-10 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-neutral-800"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPasswordChange(!showPasswordChange)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPasswordChange ? (
                    <EyeOff className="h-4 w-4 text-neutral-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-neutral-400" />
                  )}
                </button>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                User will be required to change password on first login
              </p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button type="submit" className="btn-primary flex-1">
              {selectedUser ? 'Update User' : 'Create User'}
            </button>
            <button
              type="button"
              onClick={() => setShowUserModal(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminSettings;