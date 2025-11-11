import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Save, 
  RefreshCw,
  Bell,
  Shield,
  Database,
  Mail,
  Globe,
  Lock,
  Users,
  FileText,
  BarChart3,
  Zap,
  AlertTriangle,
  CheckCircle,
  Info,
  Eye,
  EyeOff
} from 'lucide-react';
import Card from '../../components/Card';

const SystemSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [settings, setSettings] = useState({});

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSettings(generateMockSettings());
    } catch (error) {
      console.error('Failed to load settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockSettings = () => {
    return {
      general: {
        siteName: 'Nigerian E-Invoice Platform',
        siteDescription: 'NITDA & NDPC Compliant Access Point Provider',
        timezone: 'Africa/Lagos',
        dateFormat: 'DD/MM/YYYY',
        currency: 'NGN',
        language: 'en-NG',
        maintenanceMode: false,
        debugMode: false,
      },
      security: {
        mfaRequired: true,
        passwordPolicy: {
          minLength: 8,
          requireUppercase: true,
          requireLowercase: true,
          requireNumbers: true,
          requireSymbols: true,
          expireDays: 90,
        },
        sessionTimeout: 30, // minutes
        maxLoginAttempts: 5,
        lockoutDuration: 15, // minutes
        ipWhitelist: ['192.168.1.0/24', '10.0.0.0/8'],
        auditLogging: true,
        encryptionLevel: 'AES-256',
      },
      notifications: {
        emailEnabled: true,
        smsEnabled: true,
        pushEnabled: true,
        webhookEnabled: true,
        emailTemplates: {
          welcome: true,
          invoiceValidated: true,
          complianceAlert: true,
          systemMaintenance: true,
        },
        alertThresholds: {
          failedLogins: 3,
          highVolumeInvoices: 1000,
          complianceScore: 85,
          systemLoad: 80,
        },
      },
      integration: {
        firsApiEnabled: true,
        firsApiUrl: 'https://api.firs.gov.ng/v1',
        firsApiKey: '••••••••••••••••',
        ndpaCompliance: true,
        iso27001: true,
        nitdaFramework: true,
        backupEnabled: true,
        backupFrequency: 'daily',
        backupRetention: 30, // days
      },
      invoice: {
        autoValidation: true,
        requireDigitalSignature: true,
        maxFileSize: 10, // MB
        supportedFormats: ['XML', 'UBL', 'JSON'],
        vatRate: 7.5,
        withholdingTaxRate: 5.0,
        stampDutyRate: 0.75,
        irnGeneration: 'automatic',
        archiveAfterDays: 365,
      },
      compliance: {
        ndpaSettings: {
          dataRetentionDays: 2555, // 7 years
          consentRequired: true,
          rightToErasure: true,
          dataPortability: true,
          breachNotificationHours: 72,
        },
        auditSettings: {
          fullAuditFrequency: 'quarterly',
          complianceReporting: 'monthly',
          riskAssessment: 'bi-annual',
          penetrationTesting: 'annual',
        },
        certifications: {
          iso27001: true,
          nitdaCertified: true,
          soc2Type2: false,
          pcidss: false,
        },
      },
    };
  };

  const handleSaveSettings = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Failed to save settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const updateNestedSetting = (category, parentKey, childKey, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [parentKey]: {
          ...prev[category][parentKey],
          [childKey]: value
        }
      }
    }));
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'integration', label: 'Integration', icon: Globe },
    { id: 'invoice', label: 'Invoice Settings', icon: FileText },
    { id: 'compliance', label: 'Compliance', icon: Lock },
  ];

  if (loading && !settings.general) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Settings className="w-6 h-6 text-primary-600 animate-spin" />
          <span className="text-neutral-600 dark:text-neutral-400">Loading settings...</span>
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
            System Settings
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Configure platform settings and compliance parameters
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={loadSettings}
            className="btn-secondary flex items-center gap-2"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button 
            onClick={handleSaveSettings}
            className="btn-primary flex items-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Save Status */}
      {saved && (
        <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            <span className="text-green-800 dark:text-green-200 font-medium">
              Settings saved successfully!
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <Card className="p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                        : 'hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <Card className="p-6">
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  General Settings
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Site Name
                    </label>
                    <input
                      type="text"
                      className="input-primary w-full"
                      value={settings.general?.siteName || ''}
                      onChange={(e) => updateSetting('general', 'siteName', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Timezone
                    </label>
                    <select
                      className="input-primary w-full"
                      value={settings.general?.timezone || ''}
                      onChange={(e) => updateSetting('general', 'timezone', e.target.value)}
                    >
                      <option value="Africa/Lagos">Africa/Lagos (WAT)</option>
                      <option value="UTC">UTC</option>
                      <option value="Europe/London">Europe/London (GMT)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Date Format
                    </label>
                    <select
                      className="input-primary w-full"
                      value={settings.general?.dateFormat || ''}
                      onChange={(e) => updateSetting('general', 'dateFormat', e.target.value)}
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Currency
                    </label>
                    <select
                      className="input-primary w-full"
                      value={settings.general?.currency || ''}
                      onChange={(e) => updateSetting('general', 'currency', e.target.value)}
                    >
                      <option value="NGN">Nigerian Naira (NGN)</option>
                      <option value="USD">US Dollar (USD)</option>
                      <option value="EUR">Euro (EUR)</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Site Description
                  </label>
                  <textarea
                    className="input-primary w-full h-24"
                    value={settings.general?.siteDescription || ''}
                    onChange={(e) => updateSetting('general', 'siteDescription', e.target.value)}
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        Maintenance Mode
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Enable to temporarily disable access for maintenance
                      </p>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={settings.general?.maintenanceMode || false}
                        onChange={(e) => updateSetting('general', 'maintenanceMode', e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        Debug Mode
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Enable detailed logging for development
                      </p>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={settings.general?.debugMode || false}
                        onChange={(e) => updateSetting('general', 'debugMode', e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Security Settings
                </h3>
                
                <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800 dark:text-yellow-200">
                        Security Notice
                      </h4>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                        Changes to security settings will affect all users. Please review carefully before saving.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        Multi-Factor Authentication Required
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Require MFA for all user accounts
                      </p>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={settings.security?.mfaRequired || false}
                        onChange={(e) => updateSetting('security', 'mfaRequired', e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        Audit Logging
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Log all user activities for compliance
                      </p>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={settings.security?.auditLogging || false}
                        onChange={(e) => updateSetting('security', 'auditLogging', e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Session Timeout (minutes)
                    </label>
                    <input
                      type="number"
                      className="input-primary w-full"
                      value={settings.security?.sessionTimeout || ''}
                      onChange={(e) => updateSetting('security', 'sessionTimeout', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Max Login Attempts
                    </label>
                    <input
                      type="number"
                      className="input-primary w-full"
                      value={settings.security?.maxLoginAttempts || ''}
                      onChange={(e) => updateSetting('security', 'maxLoginAttempts', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Lockout Duration (minutes)
                    </label>
                    <input
                      type="number"
                      className="input-primary w-full"
                      value={settings.security?.lockoutDuration || ''}
                      onChange={(e) => updateSetting('security', 'lockoutDuration', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Encryption Level
                    </label>
                    <select
                      className="input-primary w-full"
                      value={settings.security?.encryptionLevel || ''}
                      onChange={(e) => updateSetting('security', 'encryptionLevel', e.target.value)}
                    >
                      <option value="AES-128">AES-128</option>
                      <option value="AES-256">AES-256</option>
                      <option value="AES-512">AES-512</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    IP Whitelist (one per line)
                  </label>
                  <textarea
                    className="input-primary w-full h-24"
                    value={settings.security?.ipWhitelist?.join('\n') || ''}
                    onChange={(e) => updateSetting('security', 'ipWhitelist', e.target.value.split('\n').filter(ip => ip.trim()))}
                    placeholder="192.168.1.0/24&#10;10.0.0.0/8"
                  />
                </div>
              </div>
            )}

            {/* Invoice Settings */}
            {activeTab === 'invoice' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Invoice Settings
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        Auto Validation
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Automatically validate invoices upon upload
                      </p>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={settings.invoice?.autoValidation || false}
                        onChange={(e) => updateSetting('invoice', 'autoValidation', e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-neutral-900 dark:text-neutral-100">
                        Require Digital Signature
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Mandate digital signatures for all invoices
                      </p>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={settings.invoice?.requireDigitalSignature || false}
                        onChange={(e) => updateSetting('invoice', 'requireDigitalSignature', e.target.checked)}
                      />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Max File Size (MB)
                    </label>
                    <input
                      type="number"
                      className="input-primary w-full"
                      value={settings.invoice?.maxFileSize || ''}
                      onChange={(e) => updateSetting('invoice', 'maxFileSize', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      VAT Rate (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      className="input-primary w-full"
                      value={settings.invoice?.vatRate || ''}
                      onChange={(e) => updateSetting('invoice', 'vatRate', parseFloat(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Withholding Tax Rate (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      className="input-primary w-full"
                      value={settings.invoice?.withholdingTaxRate || ''}
                      onChange={(e) => updateSetting('invoice', 'withholdingTaxRate', parseFloat(e.target.value))}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Archive After (days)
                    </label>
                    <input
                      type="number"
                      className="input-primary w-full"
                      value={settings.invoice?.archiveAfterDays || ''}
                      onChange={(e) => updateSetting('invoice', 'archiveAfterDays', parseInt(e.target.value))}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Add other tabs content here */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Notification Settings
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Configure notification channels and alert thresholds.
                </p>
                {/* Add notifications settings content */}
              </div>
            )}

            {activeTab === 'integration' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Integration Settings
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Configure external integrations and API connections.
                </p>
                {/* Add integration settings content */}
              </div>
            )}

            {activeTab === 'compliance' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Compliance Settings
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Configure NDPA, NITDA, and ISO 27001 compliance parameters.
                </p>
                {/* Add compliance settings content */}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;