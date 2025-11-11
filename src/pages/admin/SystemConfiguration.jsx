import React, { useState, useEffect } from 'react';
import { 
  Settings,
  Save,
  RotateCcw,
  Mail,
  Globe,
  Shield,
  Database,
  Bell,
  Palette,
  Clock,
  FileText,
  Users,
  Activity,
  AlertTriangle,
  Check,
  Info,
  Eye,
  EyeOff
} from 'lucide-react';
import Card from '../../components/Card';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    // General Settings
    systemName: 'Nigeria APP Platform',
    systemDescription: 'Automated Processing Platform for Nigerian Businesses',
    supportEmail: 'support@nigeriaapp.gov.ng',
    adminEmail: 'admin@nigeriaapp.gov.ng',
    maintenanceMode: false,
    allowRegistration: true,
    
    // Security Settings
    sessionTimeout: 30,
    passwordPolicy: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
      expiryDays: 90
    },
    twoFactorRequired: false,
    maxLoginAttempts: 5,
    accountLockoutDuration: 15,
    
    // Tax Settings
    defaultVatRate: 7.5,
    defaultWhtRates: {
      professional: 5,
      construction: 5,
      manufacturing: 1,
      interest: 10,
      dividend: 10,
      rent: 10
    },
    taxYearStart: '01-01',
    enableAutoTaxCalculation: true,
    
    // Invoice Settings
    invoicePrefix: 'NGN-APP',
    invoiceNumbering: 'auto',
    invoiceStartNumber: 1000,
    enableDrafts: true,
    autoArchiveAfterDays: 365,
    
    // Notification Settings
    emailNotifications: {
      newUser: true,
      invoiceCreated: true,
      complianceAlert: true,
      systemMaintenance: true,
      securityAlert: true
    },
    smsNotifications: {
      criticalAlerts: true,
      invoiceStatusChange: false,
      complianceDeadlines: true
    },
    
    // Backup Settings
    autoBackup: true,
    backupFrequency: 'daily',
    backupRetentionDays: 30,
    backupLocation: 'local',
    
    // Compliance Settings
    complianceFrameworks: {
      ndpa: true,
      nitda: true,
      iso27001: false,
      gdpr: false
    },
    auditRetentionYears: 7,
    enableComplianceMonitoring: true,
    
    // API Settings
    apiRateLimit: 1000,
    apiKeyExpiry: 365,
    enableApiLogging: true,
    
    // Display Settings
    theme: 'system',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    currency: 'NGN',
    language: 'en',
    timezone: 'Africa/Lagos'
  });

  const [modifiedSettings, setModifiedSettings] = useState({});
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const tabs = [
    { id: 'general', name: 'General', icon: Settings },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'tax', name: 'Tax Configuration', icon: FileText },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'compliance', name: 'Compliance', icon: AlertTriangle },
    { id: 'system', name: 'System & API', icon: Database }
  ];

  const updateSetting = (path, value) => {
    const newSettings = { ...settings };
    const keys = path.split('.');
    let current = newSettings;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    
    setSettings(newSettings);
    setModifiedSettings({ ...modifiedSettings, [path]: value });
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save operation
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    setModifiedSettings({});
    
    // Show success message simulation
    console.log('Settings saved successfully!');
    alert('Settings saved successfully!');
  };

  const handleReset = () => {
    // Reset to original values
    setModifiedSettings({});
    console.log('Settings reset to defaults');
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            System Name
          </label>
          <input
            type="text"
            className="input-primary"
            value={settings.systemName}
            onChange={(e) => updateSetting('systemName', e.target.value)}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Support Email
          </label>
          <input
            type="email"
            className="input-primary"
            value={settings.supportEmail}
            onChange={(e) => updateSetting('supportEmail', e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          System Description
        </label>
        <textarea
          className="input-primary"
          rows={3}
          value={settings.systemDescription}
          onChange={(e) => updateSetting('systemDescription', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Theme
          </label>
          <select
            className="input-primary"
            value={settings.theme}
            onChange={(e) => updateSetting('theme', e.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Date Format
          </label>
          <select
            className="input-primary"
            value={settings.dateFormat}
            onChange={(e) => updateSetting('dateFormat', e.target.value)}
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Timezone
          </label>
          <select
            className="input-primary"
            value={settings.timezone}
            onChange={(e) => updateSetting('timezone', e.target.value)}
          >
            <option value="Africa/Lagos">Africa/Lagos (WAT)</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">America/New_York (EST)</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox"
            checked={settings.maintenanceMode}
            onChange={(e) => updateSetting('maintenanceMode', e.target.checked)}
          />
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Maintenance Mode
          </span>
        </label>
        
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox"
            checked={settings.allowRegistration}
            onChange={(e) => updateSetting('allowRegistration', e.target.checked)}
          />
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Allow User Registration
          </span>
        </label>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Session Timeout (minutes)
          </label>
          <input
            type="number"
            className="input-primary"
            value={settings.sessionTimeout}
            onChange={(e) => updateSetting('sessionTimeout', parseInt(e.target.value))}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Max Login Attempts
          </label>
          <input
            type="number"
            className="input-primary"
            value={settings.maxLoginAttempts}
            onChange={(e) => updateSetting('maxLoginAttempts', parseInt(e.target.value))}
          />
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          Password Policy
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Minimum Length
            </label>
            <input
              type="number"
              className="input-primary"
              value={settings.passwordPolicy.minLength}
              onChange={(e) => updateSetting('passwordPolicy.minLength', parseInt(e.target.value))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Password Expiry (days)
            </label>
            <input
              type="number"
              className="input-primary"
              value={settings.passwordPolicy.expiryDays}
              onChange={(e) => updateSetting('passwordPolicy.expiryDays', parseInt(e.target.value))}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.passwordPolicy.requireUppercase}
              onChange={(e) => updateSetting('passwordPolicy.requireUppercase', e.target.checked)}
            />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">Uppercase</span>
          </label>
          
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.passwordPolicy.requireLowercase}
              onChange={(e) => updateSetting('passwordPolicy.requireLowercase', e.target.checked)}
            />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">Lowercase</span>
          </label>
          
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.passwordPolicy.requireNumbers}
              onChange={(e) => updateSetting('passwordPolicy.requireNumbers', e.target.checked)}
            />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">Numbers</span>
          </label>
          
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.passwordPolicy.requireSpecialChars}
              onChange={(e) => updateSetting('passwordPolicy.requireSpecialChars', e.target.checked)}
            />
            <span className="text-sm text-neutral-700 dark:text-neutral-300">Special Chars</span>
          </label>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox"
            checked={settings.twoFactorRequired}
            onChange={(e) => updateSetting('twoFactorRequired', e.target.checked)}
          />
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Require Two-Factor Authentication
          </span>
        </label>
      </div>
    </div>
  );

  const renderTaxSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Default VAT Rate (%)
          </label>
          <input
            type="number"
            step="0.1"
            className="input-primary"
            value={settings.defaultVatRate}
            onChange={(e) => updateSetting('defaultVatRate', parseFloat(e.target.value))}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Tax Year Start
          </label>
          <input
            type="text"
            placeholder="MM-DD"
            className="input-primary"
            value={settings.taxYearStart}
            onChange={(e) => updateSetting('taxYearStart', e.target.value)}
          />
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          Withholding Tax Rates (%)
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Professional Services
            </label>
            <input
              type="number"
              step="0.1"
              className="input-primary"
              value={settings.defaultWhtRates.professional}
              onChange={(e) => updateSetting('defaultWhtRates.professional', parseFloat(e.target.value))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Construction
            </label>
            <input
              type="number"
              step="0.1"
              className="input-primary"
              value={settings.defaultWhtRates.construction}
              onChange={(e) => updateSetting('defaultWhtRates.construction', parseFloat(e.target.value))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Manufacturing
            </label>
            <input
              type="number"
              step="0.1"
              className="input-primary"
              value={settings.defaultWhtRates.manufacturing}
              onChange={(e) => updateSetting('defaultWhtRates.manufacturing', parseFloat(e.target.value))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Interest
            </label>
            <input
              type="number"
              step="0.1"
              className="input-primary"
              value={settings.defaultWhtRates.interest}
              onChange={(e) => updateSetting('defaultWhtRates.interest', parseFloat(e.target.value))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Dividend
            </label>
            <input
              type="number"
              step="0.1"
              className="input-primary"
              value={settings.defaultWhtRates.dividend}
              onChange={(e) => updateSetting('defaultWhtRates.dividend', parseFloat(e.target.value))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Rent
            </label>
            <input
              type="number"
              step="0.1"
              className="input-primary"
              value={settings.defaultWhtRates.rent}
              onChange={(e) => updateSetting('defaultWhtRates.rent', parseFloat(e.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox"
            checked={settings.enableAutoTaxCalculation}
            onChange={(e) => updateSetting('enableAutoTaxCalculation', e.target.checked)}
          />
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Enable Automatic Tax Calculation
          </span>
        </label>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          Email Notifications
        </h4>
        
        <div className="space-y-3">
          {Object.entries(settings.emailNotifications).map(([key, value]) => (
            <label key={key} className="flex items-center justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
              <div>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </span>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Receive email notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </p>
              </div>
              <input
                type="checkbox"
                className="checkbox"
                checked={value}
                onChange={(e) => updateSetting(`emailNotifications.${key}`, e.target.checked)}
              />
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          SMS Notifications
        </h4>
        
        <div className="space-y-3">
          {Object.entries(settings.smsNotifications).map(([key, value]) => (
            <label key={key} className="flex items-center justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
              <div>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </span>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Receive SMS notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </p>
              </div>
              <input
                type="checkbox"
                className="checkbox"
                checked={value}
                onChange={(e) => updateSetting(`smsNotifications.${key}`, e.target.checked)}
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderComplianceSettings = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          Compliance Frameworks
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex items-center justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
            <div>
              <span className="font-medium text-neutral-900 dark:text-neutral-100">NDPA</span>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Nigeria Data Protection Act</p>
            </div>
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.complianceFrameworks.ndpa}
              onChange={(e) => updateSetting('complianceFrameworks.ndpa', e.target.checked)}
            />
          </label>
          
          <label className="flex items-center justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
            <div>
              <span className="font-medium text-neutral-900 dark:text-neutral-100">NITDA</span>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Nigeria Information Technology Development Agency</p>
            </div>
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.complianceFrameworks.nitda}
              onChange={(e) => updateSetting('complianceFrameworks.nitda', e.target.checked)}
            />
          </label>
          
          <label className="flex items-center justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
            <div>
              <span className="font-medium text-neutral-900 dark:text-neutral-100">ISO 27001</span>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Information Security Management</p>
            </div>
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.complianceFrameworks.iso27001}
              onChange={(e) => updateSetting('complianceFrameworks.iso27001', e.target.checked)}
            />
          </label>
          
          <label className="flex items-center justify-between p-3 border border-neutral-200 dark:border-neutral-700 rounded-lg">
            <div>
              <span className="font-medium text-neutral-900 dark:text-neutral-100">GDPR</span>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">General Data Protection Regulation</p>
            </div>
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.complianceFrameworks.gdpr}
              onChange={(e) => updateSetting('complianceFrameworks.gdpr', e.target.checked)}
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Audit Retention (Years)
          </label>
          <input
            type="number"
            className="input-primary"
            value={settings.auditRetentionYears}
            onChange={(e) => updateSetting('auditRetentionYears', parseInt(e.target.value))}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox"
            checked={settings.enableComplianceMonitoring}
            onChange={(e) => updateSetting('enableComplianceMonitoring', e.target.checked)}
          />
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Enable Compliance Monitoring
          </span>
        </label>
      </div>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          API Configuration
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Rate Limit (requests/hour)
            </label>
            <input
              type="number"
              className="input-primary"
              value={settings.apiRateLimit}
              onChange={(e) => updateSetting('apiRateLimit', parseInt(e.target.value))}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              API Key Expiry (days)
            </label>
            <input
              type="number"
              className="input-primary"
              value={settings.apiKeyExpiry}
              onChange={(e) => updateSetting('apiKeyExpiry', parseInt(e.target.value))}
            />
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-4">
          Backup Configuration
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Backup Frequency
            </label>
            <select
              className="input-primary"
              value={settings.backupFrequency}
              onChange={(e) => updateSetting('backupFrequency', e.target.value)}
            >
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Retention (days)
            </label>
            <input
              type="number"
              className="input-primary"
              value={settings.backupRetentionDays}
              onChange={(e) => updateSetting('backupRetentionDays', parseInt(e.target.value))}
            />
          </div>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.autoBackup}
              onChange={(e) => updateSetting('autoBackup', e.target.checked)}
            />
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Enable Automatic Backups
            </span>
          </label>
          
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="checkbox"
              checked={settings.enableApiLogging}
              onChange={(e) => updateSetting('enableApiLogging', e.target.checked)}
            />
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Enable API Logging
            </span>
          </label>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'security':
        return renderSecuritySettings();
      case 'tax':
        return renderTaxSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'compliance':
        return renderComplianceSettings();
      case 'system':
        return renderSystemSettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            System Settings
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Configure system-wide settings and preferences
          </p>
        </div>
        
        <div className="flex gap-3">
          <button 
            className="btn-secondary flex items-center gap-2"
            onClick={handleReset}
            disabled={Object.keys(modifiedSettings).length === 0}
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button 
            className="btn-primary flex items-center gap-2"
            onClick={handleSave}
            disabled={isSaving || Object.keys(modifiedSettings).length === 0}
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <Card className="p-6">
        <div className="flex flex-wrap gap-2 border-b border-neutral-200 dark:border-neutral-700 pb-4 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                  : 'hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.name}
            </button>
          ))}
        </div>

        {renderContent()}
      </Card>

      {/* Modified Settings Warning */}
      {Object.keys(modifiedSettings).length > 0 && (
        <Card className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <div>
              <p className="font-medium text-yellow-800 dark:text-yellow-200">
                Unsaved Changes
              </p>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                You have {Object.keys(modifiedSettings).length} unsaved change(s). Remember to save your settings.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default SystemSettings;