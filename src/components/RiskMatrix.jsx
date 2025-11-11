import React from 'react';
import { clsx } from 'clsx';

const RiskMatrix = ({ risks = [], className }) => {
  // Risk matrix configuration
  const impactLevels = [
    { id: 5, label: 'Critical', color: 'bg-red-600' },
    { id: 4, label: 'High', color: 'bg-red-500' },
    { id: 3, label: 'Medium', color: 'bg-yellow-500' },
    { id: 2, label: 'Low', color: 'bg-green-500' },
    { id: 1, label: 'Negligible', color: 'bg-green-400' }
  ];

  const probabilityLevels = [
    { id: 1, label: 'Rare' },
    { id: 2, label: 'Unlikely' },
    { id: 3, label: 'Possible' },
    { id: 4, label: 'Likely' },
    { id: 5, label: 'Almost Certain' }
  ];

  // Calculate risk level based on impact and probability
  const getRiskLevel = (impact, probability) => {
    const score = impact * probability;
    if (score >= 20) return { level: 'critical', color: 'bg-red-600' };
    if (score >= 15) return { level: 'high', color: 'bg-red-500' };
    if (score >= 10) return { level: 'medium', color: 'bg-yellow-500' };
    if (score >= 5) return { level: 'low', color: 'bg-green-500' };
    return { level: 'negligible', color: 'bg-green-400' };
  };

  // Get risks for a specific cell
  const getRisksForCell = (impact, probability) => {
    return risks.filter(risk => risk.impact === impact && risk.probability === probability);
  };

  return (
    <div className={clsx('bg-white dark:bg-neutral-800 rounded-xl p-6', className)}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
          Risk Assessment Matrix
        </h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Visual representation of risks plotted by impact and probability
        </p>
      </div>

      <div className="grid grid-cols-6 gap-1">
        {/* Header row */}
        <div className="p-2"></div>
        {probabilityLevels.map(prob => (
          <div key={prob.id} className="p-2 text-center">
            <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
              {prob.label}
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              ({prob.id})
            </div>
          </div>
        ))}

        {/* Matrix cells */}
        {impactLevels.map(impact => (
          <React.Fragment key={impact.id}>
            {/* Impact label */}
            <div className="p-2 flex items-center">
              <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300 transform -rotate-90 whitespace-nowrap">
                {impact.label} ({impact.id})
              </div>
            </div>

            {/* Risk cells */}
            {probabilityLevels.map(probability => {
              const cellRisks = getRisksForCell(impact.id, probability.id);
              const riskLevel = getRiskLevel(impact.id, probability.id);
              
              return (
                <div
                  key={`${impact.id}-${probability.id}`}
                  className={clsx(
                    'aspect-square p-1 rounded border border-neutral-200 dark:border-neutral-700 relative',
                    riskLevel.color,
                    'opacity-80 hover:opacity-100 transition-opacity cursor-pointer'
                  )}
                  title={`Impact: ${impact.label}, Probability: ${probability.label}\nRisks: ${cellRisks.length}`}
                >
                  {cellRisks.length > 0 && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">
                        {cellRisks.length}
                      </span>
                    </div>
                  )}
                  
                  {/* Risk details on hover */}
                  {cellRisks.length > 0 && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg p-2 opacity-0 group-hover:opacity-100 z-10 shadow-lg">
                      <div className="text-xs space-y-1">
                        {cellRisks.slice(0, 3).map((risk, index) => (
                          <div key={index} className="text-neutral-700 dark:text-neutral-300">
                            • {risk.title}
                          </div>
                        ))}
                        {cellRisks.length > 3 && (
                          <div className="text-neutral-500 dark:text-neutral-400">
                            +{cellRisks.length - 3} more...
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-600 rounded"></div>
          <span className="text-xs text-neutral-600 dark:text-neutral-400">Critical (20-25)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-xs text-neutral-600 dark:text-neutral-400">High (15-19)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span className="text-xs text-neutral-600 dark:text-neutral-400">Medium (10-14)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-xs text-neutral-600 dark:text-neutral-400">Low (5-9)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-400 rounded"></div>
          <span className="text-xs text-neutral-600 dark:text-neutral-400">Negligible (1-4)</span>
        </div>
      </div>

      {/* Summary */}
      {risks.length > 0 && (
        <div className="mt-4 grid grid-cols-5 gap-2 text-center">
          {['critical', 'high', 'medium', 'low', 'negligible'].map(level => {
            const count = risks.filter(risk => {
              const riskLevel = getRiskLevel(risk.impact, risk.probability);
              return riskLevel.level === level;
            }).length;
            
            return (
              <div key={level} className="p-2 bg-neutral-50 dark:bg-neutral-700 rounded">
                <div className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                  {count}
                </div>
                <div className="text-xs text-neutral-600 dark:text-neutral-400 capitalize">
                  {level}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RiskMatrix;