import React, { useState, useEffect } from 'react';
import { AlertTriangle, X, Clock, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

const IncidentAlert = ({ 
  incident,
  onClose,
  onAcknowledge,
  autoClose = false,
  autoCloseDelay = 5000,
  className 
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState(autoClose ? autoCloseDelay / 1000 : 0);

  useEffect(() => {
    if (autoClose && autoCloseDelay) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleClose();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [autoClose, autoCloseDelay]);

  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          bgColor: 'bg-red-500',
          textColor: 'text-white',
          borderColor: 'border-red-600',
          icon: AlertTriangle,
          pulse: true
        };
      case 'high':
        return {
          bgColor: 'bg-orange-500',
          textColor: 'text-white',
          borderColor: 'border-orange-600',
          icon: AlertTriangle,
          pulse: false
        };
      case 'medium':
        return {
          bgColor: 'bg-yellow-500',
          textColor: 'text-black',
          borderColor: 'border-yellow-600',
          icon: AlertCircle,
          pulse: false
        };
      case 'low':
        return {
          bgColor: 'bg-blue-500',
          textColor: 'text-white',
          borderColor: 'border-blue-600',
          icon: AlertCircle,
          pulse: false
        };
      default:
        return {
          bgColor: 'bg-gray-500',
          textColor: 'text-white',
          borderColor: 'border-gray-600',
          icon: AlertCircle,
          pulse: false
        };
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) {
      onClose(incident.id);
    }
  };

  const handleAcknowledge = () => {
    if (onAcknowledge) {
      onAcknowledge(incident.id);
    }
    handleClose();
  };

  if (!isVisible) return null;

  const config = getSeverityConfig(incident.severity);
  const Icon = config.icon;

  return (
    <div className={clsx(
      'fixed top-4 right-4 z-50 max-w-md w-full transform transition-all duration-300',
      'animate-slide-up',
      className
    )}>
      <div className={clsx(
        'rounded-lg border-l-4 shadow-lg p-4',
        'bg-white dark:bg-neutral-800',
        'border-neutral-200 dark:border-neutral-700',
        config.borderColor,
        config.pulse && 'animate-pulse'
      )}>
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className={clsx('p-1 rounded', config.bgColor)}>
              <Icon className={clsx('w-4 h-4', config.textColor)} />
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100">
                Security Incident
              </h4>
              <span className={clsx(
                'text-xs font-medium px-2 py-1 rounded',
                config.bgColor,
                config.textColor
              )}>
                {incident.severity?.toUpperCase()}
              </span>
            </div>
          </div>
          
          <button
            onClick={handleClose}
            className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="mb-3">
          <h5 className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
            {incident.title}
          </h5>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {incident.description}
          </p>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-2 gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-3">
          <div>
            <span className="font-medium">Type:</span> {incident.type}
          </div>
          <div>
            <span className="font-medium">Source:</span> {incident.source}
          </div>
          <div>
            <span className="font-medium">Time:</span> {new Date(incident.timestamp).toLocaleTimeString()}
          </div>
          <div>
            <span className="font-medium">ID:</span> {incident.id?.slice(0, 8)}...
          </div>
        </div>

        {/* Auto-close timer */}
        {autoClose && timeLeft > 0 && (
          <div className="mb-3">
            <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
              <Clock className="w-3 h-3" />
              <span>Auto-closing in {timeLeft}s</span>
            </div>
            <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-1 mt-1">
              <div 
                className="h-1 bg-primary-500 rounded-full transition-all duration-1000 ease-linear"
                style={{ width: `${(timeLeft / (autoCloseDelay / 1000)) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleAcknowledge}
            className="flex-1 px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm rounded transition-colors"
          >
            Acknowledge
          </button>
          <button
            onClick={handleClose}
            className="px-3 py-2 bg-neutral-200 dark:bg-neutral-700 hover:bg-neutral-300 dark:hover:bg-neutral-600 text-neutral-700 dark:text-neutral-300 text-sm rounded transition-colors"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};

// Container component for managing multiple incident alerts
export const IncidentAlertContainer = ({ incidents = [], onClose, onAcknowledge }) => {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {incidents.slice(0, 3).map((incident, index) => (
        <IncidentAlert
          key={incident.id}
          incident={incident}
          onClose={onClose}
          onAcknowledge={onAcknowledge}
          autoClose={incident.severity !== 'critical'}
          autoCloseDelay={incident.severity === 'high' ? 8000 : 5000}
          className={index > 0 ? 'mt-2' : ''}
        />
      ))}
      
      {incidents.length > 3 && (
        <div className="bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 p-3 text-center shadow-lg">
          <span className="text-sm text-neutral-600 dark:text-neutral-400">
            +{incidents.length - 3} more incidents
          </span>
        </div>
      )}
    </div>
  );
};

export default IncidentAlert;