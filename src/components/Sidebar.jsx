import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Shield, 
  Settings, 
  Globe, 
  AlertTriangle,
  Users,
  BarChart3,
  Menu,
  X,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const { user, hasPermission } = useAuth();
  const [expandedSections, setExpandedSections] = useState(['main']);

  const toggleSection = (section) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const menuSections = [
    {
      id: 'main',
      title: 'Main',
      items: [
        {
          path: '/dashboard',
          label: 'Dashboard',
          icon: LayoutDashboard,
          permission: 'dashboard'
        }
      ]
    },
    {
      id: 'invoice',
      title: 'Invoice Management',
      items: [
        {
          path: '/invoices/list',
          label: 'All Invoices',
          icon: FileText,
          permission: 'invoices'
        },
        {
          path: '/invoices/upload',
          label: 'Upload Invoice',
          icon: FileText,
          permission: 'invoices'
        },
        {
          path: '/invoices/validation',
          label: 'Validation Engine',
          icon: FileText,
          permission: 'invoices'
        },
        {
          path: '/invoices/analytics',
          label: 'Analytics',
          icon: BarChart3,
          permission: 'invoices'
        }
      ]
    },
    {
      id: 'compliance',
      title: 'Compliance & Legal',
      items: [
        {
          path: '/compliance/dashboard',
          label: 'Compliance Dashboard',
          icon: Shield,
          permission: 'compliance'
        },
        {
          path: '/compliance/audit-trail',
          label: 'Audit Trail',
          icon: Shield,
          permission: 'audit'
        },
        {
          path: '/compliance/reports',
          label: 'Reports',
          icon: BarChart3,
          permission: 'reports'
        }
      ]
    },
    {
      id: 'security',
      title: 'Security Center',
      items: [
        {
          path: '/security/incidents',
          label: 'Incident Response',
          icon: AlertTriangle,
          permission: 'incidents'
        },
        {
          path: '/security/monitoring',
          label: 'Security Monitoring',
          icon: Shield,
          permission: 'monitoring'
        }
      ]
    },
    {
      id: 'tax',
      title: 'Tax Management',
      items: [
        {
          path: '/tax/calculator',
          label: 'Tax Calculator',
          icon: BarChart3,
          permission: 'tax'
        }
      ]
    },
    {
      id: 'analytics',
      title: 'Analytics & Reports',
      items: [
        {
          path: '/analytics/invoices',
          label: 'Invoice Analytics',
          icon: BarChart3,
          permission: 'analytics'
        }
      ]
    },
    {
      id: 'admin',
      title: 'Administration',
      items: [
        {
          path: '/admin/users',
          label: 'User Management',
          icon: Users,
          permission: 'admin'
        },
        {
          path: '/admin/clients',
          label: 'Client Management',
          icon: Users,
          permission: 'admin'
        },
        {
          path: '/admin/settings',
          label: 'System Settings',
          icon: Settings,
          permission: 'admin'
        }
      ]
    }
  ];

  const filteredSections = menuSections.map(section => ({
    ...section,
    items: section.items.filter(item => 
      hasPermission('all') || hasPermission(item.permission)
    )
  })).filter(section => section.items.length > 0);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={clsx(
        'fixed top-0 left-0 h-full bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-700 z-50 transition-transform duration-300',
        'w-64',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 dark:border-neutral-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">APP</span>
              </div>
              <div>
                <h1 className="font-bold text-neutral-900 dark:text-neutral-100">
                  APP Platform
                </h1>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  E-Invoice Compliance
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
              <span className="text-primary-600 dark:text-primary-400 font-medium">
                {user?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-neutral-900 dark:text-neutral-100 truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 capitalize">
                {user?.role?.replace('-', ' ') || 'User'}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {filteredSections.map((section) => (
            <div key={section.id} className="mb-2">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <span>{section.title}</span>
                {expandedSections.includes(section.id) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
              
              {expandedSections.includes(section.id) && (
                <div className="ml-4">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={clsx(
                          'flex items-center gap-3 px-4 py-2 text-sm rounded-lg mb-1 transition-colors',
                          isActive
                            ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border-r-2 border-primary-600'
                            : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-100'
                        )}
                      >
                        <Icon className="w-4 h-4" />
                        {item.label}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-700">
          <div className="text-xs text-neutral-500 dark:text-neutral-400 space-y-1">
            <p>© 2025 APP Platform</p>
            <p>NITDA Compliant • ISO 27001</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;