import React from 'react';
import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';
import { clsx } from 'clsx';

const NotificationBanner = ({ 
  type = 'info', 
  title, 
  message, 
  onClose, 
  closeable = true,
  className,
  ...props 
}) => {
  const variants = {
    success: {
      bg: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
      text: 'text-green-800 dark:text-green-200',
      icon: CheckCircle,
      iconColor: 'text-green-500'
    },
    error: {
      bg: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
      text: 'text-red-800 dark:text-red-200',
      icon: XCircle,
      iconColor: 'text-red-500'
    },
    warning: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
      text: 'text-yellow-800 dark:text-yellow-200',
      icon: AlertCircle,
      iconColor: 'text-yellow-500'
    },
    info: {
      bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
      text: 'text-blue-800 dark:text-blue-200',
      icon: Info,
      iconColor: 'text-blue-500'
    }
  };

  const variant = variants[type];
  const Icon = variant.icon;

  return (
    <div 
      className={clsx(
        'border rounded-lg p-4',
        variant.bg,
        variant.text,
        className
      )}
      {...props}
    >
      <div className="flex items-start gap-3">
        <Icon className={clsx('w-5 h-5 mt-0.5 flex-shrink-0', variant.iconColor)} />
        
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className="font-medium mb-1">{title}</h4>
          )}
          {message && (
            <p className="text-sm">{message}</p>
          )}
        </div>
        
        {closeable && onClose && (
          <button
            onClick={onClose}
            className={clsx(
              'flex-shrink-0 p-1 rounded-md hover:bg-black hover:bg-opacity-10 transition-colors',
              variant.iconColor
            )}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

// Toast notification component for floating notifications
export const Toast = ({ 
  notifications = [], 
  onRemove 
}) => {
  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="animate-slide-up"
        >
          <NotificationBanner
            {...notification}
            onClose={() => onRemove(notification.id)}
            className="min-w-80 max-w-sm shadow-lg"
          />
        </div>
      ))}
    </div>
  );
};

export default NotificationBanner;