import React from 'react';
import { LatencyPercentilesChart } from '../components/analytics/LatencyPercentilesChart';
import { PerformanceHeatmap } from '../components/analytics/PerformanceHeatmap';
import { ErrorDistribution } from '../components/analytics/ErrorDistribution';
import { BarChart3 } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800/80 pb-4">
        <h1 className="text-xl md:text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-brand-400" />
          Infrastructure Telemetry Analytics
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Deep-dive analysis on tail latency percentiles, hourly service heatmaps, and error code distributions
        </p>
      </div>

      <LatencyPercentilesChart />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PerformanceHeatmap />
        </div>
        <div>
          <ErrorDistribution />
        </div>
      </div>
    </div>
  );
};
