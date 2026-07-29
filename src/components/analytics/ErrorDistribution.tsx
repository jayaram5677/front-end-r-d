import React from 'react';
import { Card } from '../common/Card';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

export const ErrorDistribution: React.FC = () => {
  const data = [
    { name: '504 Gateway Timeout', value: 42, color: '#EF4444' },
    { name: '502 Bad Gateway', value: 28, color: '#F59E0B' },
    { name: '429 Rate Limited', value: 18, color: '#6366F1' },
    { name: '500 Internal Error', value: 12, color: '#EC4899' },
  ];

  return (
    <Card className="flex flex-col space-y-3">
      <div className="border-b border-slate-800 pb-2">
        <h2 className="text-base font-semibold text-slate-100">Error Distribution by HTTP Status</h2>
        <p className="text-xs text-slate-400">Breakdown of non-2xx HTTP response status codes over 24h</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
        <div className="h-44 w-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={50}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="#0F172A" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-2 w-full">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-xs font-mono">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name}
              </span>
              <span className="font-bold text-slate-100">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
