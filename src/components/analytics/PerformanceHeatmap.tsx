import React from 'react';
import { Card } from '../common/Card';
import { generateAnalyticsHeatmap } from '../../data/mockData';
import { INITIAL_SERVICES } from '../../data/mockData';

export const PerformanceHeatmap: React.FC = () => {
  const heatmapData = generateAnalyticsHeatmap();
  const hours = ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];

  return (
    <Card className="flex flex-col space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div>
          <h2 className="text-base font-semibold text-slate-100">Service Latency Heatmap</h2>
          <p className="text-xs text-slate-400">Hourly p95 latency intensity matrix across all 6 core services</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
          <span>Optimal (&lt;50ms)</span>
          <span className="w-3 h-3 rounded bg-emerald-500/30 border border-emerald-500/50" />
          <span className="w-3 h-3 rounded bg-brand-500/40 border border-brand-500/60" />
          <span className="w-3 h-3 rounded bg-amber-500/50 border border-amber-500/70" />
          <span className="w-3 h-3 rounded bg-rose-500/60 border border-rose-500/80" />
          <span>Elevated (&gt;300ms)</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono">
          <thead>
            <tr>
              <th className="p-2 text-left text-slate-400 font-sans font-semibold">Service</th>
              {hours.map((h) => (
                <th key={h} className="p-2 text-center text-slate-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INITIAL_SERVICES.map((svc) => (
              <tr key={svc.id}>
                <td className="p-2 font-sans font-medium text-slate-200 truncate max-w-[140px]">
                  {svc.name}
                </td>
                {hours.map((h) => {
                  const cell = heatmapData.find(
                    (c) => c.serviceId === svc.id && c.hour === h
                  ) || { latencyMs: 30, status: 'healthy' };

                  let bgClass = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
                  if (cell.latencyMs > 250) {
                    bgClass = 'bg-rose-500/40 text-rose-200 border-rose-500/50 font-bold';
                  } else if (cell.latencyMs > 120) {
                    bgClass = 'bg-amber-500/30 text-amber-200 border-amber-500/40';
                  } else if (cell.latencyMs > 50) {
                    bgClass = 'bg-brand-500/25 text-brand-200 border-brand-500/30';
                  }

                  return (
                    <td key={h} className="p-1 text-center">
                      <div
                        title={`${svc.name} at ${h}: ${cell.latencyMs}ms`}
                        className={`py-1.5 px-1 rounded border text-[11px] transition-all hover:scale-105 cursor-pointer ${bgClass}`}
                      >
                        {cell.latencyMs}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
