import React from 'react';
import { CheckCircle, Clock, AlertTriangle, XCircle, Calendar } from 'lucide-react';
import { clsx } from 'clsx';

const AuditTimeline = ({ events = [], className }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-600 dark:text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'border-green-500';
      case 'pending':
        return 'border-yellow-500';
      case 'failed':
        return 'border-red-500';
      default:
        return 'border-gray-500';
    }
  };

  return (
    <div className={clsx('space-y-6', className)}>
      {events.map((event, index) => (
        <div key={event.id || index} className="relative flex items-start">
          {/* Timeline line */}
          {index < events.length - 1 && (
            <div className="absolute left-6 top-12 w-px h-12 bg-neutral-200 dark:bg-neutral-700" />
          )}
          
          {/* Status icon */}
          <div className={clsx(
            'flex items-center justify-center w-12 h-12 rounded-full border-2 bg-white dark:bg-neutral-800',
            getStatusColor(event.status)
          )}>
            {getStatusIcon(event.status)}
          </div>
          
          {/* Event content */}
          <div className="ml-4 flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {event.title}
                </h4>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  {event.description}
                </p>
                {event.details && (
                  <div className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                    {event.details}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 ml-4">
                <Calendar className="w-3 h-3" />
                {new Date(event.timestamp).toLocaleDateString()}
              </div>
            </div>
            
            {event.user && (
              <div className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                By: {event.user}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AuditTimeline;