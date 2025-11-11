import React from 'react';
import { CheckCircle, Clock, AlertTriangle, XCircle, Calendar, Shield } from 'lucide-react';
import { clsx } from 'clsx';
import Card from './Card';

const ComplianceStatusCard = ({ 
  framework, 
  status, 
  lastVerified, 
  nextReview, 
  score, 
  requirements = [],
  className 
}) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'compliant':
        return {
          icon: CheckCircle,
          color: 'text-green-600 dark:text-green-400',
          bgColor: 'bg-green-50 dark:bg-green-900/20',
          borderColor: 'border-green-200 dark:border-green-800',
          label: 'Compliant'
        };
      case 'pending':
        return {
          icon: Clock,
          color: 'text-yellow-600 dark:text-yellow-400',
          bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
          borderColor: 'border-yellow-200 dark:border-yellow-800',
          label: 'Pending Review'
        };
      case 'non_compliant':
        return {
          icon: XCircle,
          color: 'text-red-600 dark:text-red-400',
          bgColor: 'bg-red-50 dark:bg-red-900/20',
          borderColor: 'border-red-200 dark:border-red-800',
          label: 'Non-Compliant'
        };
      case 'review_required':
        return {
          icon: AlertTriangle,
          color: 'text-orange-600 dark:text-orange-400',
          bgColor: 'bg-orange-50 dark:bg-orange-900/20',
          borderColor: 'border-orange-200 dark:border-orange-800',
          label: 'Review Required'
        };
      default:
        return {
          icon: Shield,
          color: 'text-gray-600 dark:text-gray-400',
          bgColor: 'bg-gray-50 dark:bg-gray-900/20',
          borderColor: 'border-gray-200 dark:border-gray-800',
          label: 'Unknown'
        };
    }
  };

  const statusConfig = getStatusConfig(status);
  const StatusIcon = statusConfig.icon;

  return (
    <Card className={clsx('p-6 border-l-4', statusConfig.borderColor, className)}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={clsx('p-2 rounded-lg', statusConfig.bgColor)}>
            <StatusIcon className={clsx('w-5 h-5', statusConfig.color)} />
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
              {framework}
            </h3>
            <span className={clsx('text-sm font-medium', statusConfig.color)}>
              {statusConfig.label}
            </span>
          </div>
        </div>
        
        {score && (
          <div className="text-right">
            <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              {score}%
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              Compliance Score
            </div>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {score && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400 mb-1">
            <span>Progress</span>
            <span>{score}%</span>
          </div>
          <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
            <div 
              className={clsx(
                'h-2 rounded-full transition-all duration-300',
                score >= 90 ? 'bg-green-500' :
                score >= 70 ? 'bg-yellow-500' :
                'bg-red-500'
              )}
              style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
            />
          </div>
        </div>
      )}

      {/* Requirements Summary */}
      {requirements.length > 0 && (
        <div className="mb-4">
          <div className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            Requirements Status
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className="font-semibold text-green-600 dark:text-green-400">
                {requirements.filter(r => r.status === 'compliant').length}
              </div>
              <div className="text-neutral-500 dark:text-neutral-400">Met</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-yellow-600 dark:text-yellow-400">
                {requirements.filter(r => r.status === 'pending').length}
              </div>
              <div className="text-neutral-500 dark:text-neutral-400">Pending</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-red-600 dark:text-red-400">
                {requirements.filter(r => r.status === 'non_compliant').length}
              </div>
              <div className="text-neutral-500 dark:text-neutral-400">Issues</div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 pt-4 border-t border-neutral-200 dark:border-neutral-700">
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>Verified: {new Date(lastVerified).toLocaleDateString()}</span>
        </div>
        {nextReview && (
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>Next: {new Date(nextReview).toLocaleDateString()}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ComplianceStatusCard;