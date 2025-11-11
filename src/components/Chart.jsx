import React from 'react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#0033A0', '#00B5E2', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export const Chart = ({ 
  type = 'line', 
  data = [], 
  xKey = 'name', 
  yKey = 'value',
  height = 300,
  className = '',
  ...props 
}) => {
  const commonProps = {
    data,
    height,
    className: `w-full ${className}`,
    ...props
  };

  const renderChart = () => {
    switch (type) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey={xKey} className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey={yKey} 
              stroke="#0033A0" 
              strokeWidth={2}
              dot={{ fill: '#0033A0', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#0033A0', strokeWidth: 2 }}
            />
          </LineChart>
        );

      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey={xKey} className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey={yKey} 
              stroke="#0033A0" 
              fill="url(#colorGradient)"
              strokeWidth={2}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0033A0" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#0033A0" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
          </AreaChart>
        );

      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey={xKey} className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar 
              dataKey={yKey} 
              fill="#0033A0"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        );

      case 'pie':
        return (
          <PieChart {...commonProps}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey={yKey}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        );

      default:
        return null;
    }
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      {renderChart()}
    </ResponsiveContainer>
  );
};

// Specific chart components for common use cases
export const MetricChart = ({ title, data, type = 'line', height = 200 }) => (
  <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
      {title}
    </h3>
    <Chart type={type} data={data} height={height} />
  </div>
);

export const ComplianceChart = ({ data }) => (
  <MetricChart 
    title="Compliance Status Overview" 
    data={data} 
    type="pie" 
    height={250}
  />
);

export const ActivityChart = ({ data }) => (
  <MetricChart 
    title="Daily Activity" 
    data={data} 
    type="area" 
    height={200}
  />
);

export default Chart;