import React from 'react';
import { Shield, User, Settings, Eye, Edit } from 'lucide-react';
import { clsx } from 'clsx';

const RoleBadge = ({ 
  role, 
  permissions = [], 
  showPermissions = false, 
  size = 'md',
  className 
}) => {
  const roleConfig = {
    admin: {
      label: 'System Admin',
      color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
      icon: Shield,
      description: 'Full system access and configuration'
    },
    'compliance-officer': {
      label: 'Compliance Officer',
      color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
      icon: Shield,
      description: 'NDPA compliance and audit management'
    },
    'technical-lead': {
      label: 'Technical Lead',
      color: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
      icon: Settings,
      description: 'API and system development'
    },
    'enterprise-user': {
      label: 'Enterprise User',
      color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300',
      icon: User,
      description: 'Invoice processing and reporting'
    },
    regulator: {
      label: 'Regulator',
      color: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
      icon: Eye,
      description: 'Regulatory oversight and compliance monitoring'
    },
    dpo: {
      label: 'Data Protection Officer',
      color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300',
      icon: Shield,
      description: 'Data protection and privacy oversight'
    },
    auditor: {
      label: 'Auditor',
      color: 'bg-teal-100 text-teal-800 dark:bg-teal-900/20 dark:text-teal-300',
      icon: Eye,
      description: 'System and compliance auditing'
    },
    developer: {
      label: 'Developer',
      color: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300',
      icon: Edit,
      description: 'System development and maintenance'
    }
  };

  const config = roleConfig[role] || roleConfig['enterprise-user'];
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const permissionMap = {
    all: 'Full Access',
    dashboard: 'Dashboard',
    invoices: 'Invoice Management',
    compliance: 'Compliance',
    audit: 'Audit Trails',
    incidents: 'Incident Management',
    api: 'API Gateway',
    logs: 'System Logs',
    development: 'Development Tools',
    monitoring: 'System Monitoring',
    reports: 'Reports & Analytics',
    admin: 'Administration'
  };

  return (
    <div className={clsx('inline-flex flex-col gap-2', className)}>
      {/* Role Badge */}
      <div className={clsx(
        'inline-flex items-center gap-2 rounded-full font-medium',
        config.color,
        sizeClasses[size]
      )}>
        <Icon className={iconSizes[size]} />
        <span>{config.label}</span>
      </div>

      {/* Description */}
      {size !== 'sm' && (
        <div className="text-xs text-neutral-600 dark:text-neutral-400 max-w-xs">
          {config.description}
        </div>
      )}

      {/* Permissions */}
      {showPermissions && permissions.length > 0 && (
        <div className="space-y-1">
          <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
            Permissions:
          </div>
          <div className="flex flex-wrap gap-1">
            {permissions.includes('all') ? (
              <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300">
                Full Access
              </span>
            ) : (
              permissions.slice(0, 6).map(permission => (
                <span 
                  key={permission}
                  className="inline-flex items-center px-2 py-1 rounded text-xs bg-neutral-100 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-300"
                >
                  {permissionMap[permission] || permission}
                </span>
              ))
            )}
            {permissions.length > 6 && !permissions.includes('all') && (
              <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-neutral-100 text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400">
                +{permissions.length - 6} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RoleBadge;