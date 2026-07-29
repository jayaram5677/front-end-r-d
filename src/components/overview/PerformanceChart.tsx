import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Card } from '../common/Card';
import { useData } from '../../context/DataContext';
import { TimeRange } from '../../types';

export const PerformanceChart: React.FC = () => {
  const {
    performanceData,
    timeRange,
    setTimeRange,
    seriesVisibility,
    toggleSeries,
    isLive,
  } = useData();

  const timeRanges: { id: TimeRange; label: string }[] = [
    { id: '1h', label: '1H' },
    { id: '6h', label: '6H' },
    { id: '24h', label: '24H' },
    { id: '7d', label: '7D' },
  ];

  // Custom tooltip styling
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/95 border border-slate-800 p-3 rounded-lg shadow-xl text-xs space-y-1.5 backdrop-blur-md">
          <p className="text-slate-400 font-mono font-semibold pb-1 border-b border-slate-800">
            Time: {label}
          </p>
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-4 font-mono">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.name}:
              </span>
              <span className="font-bold text-slate-100">
                {entry.name === 'Response Time'
                  ? `${entry.value} ms`
                  : entry.name === 'Request Volume'
                  ? entry.value.toLocaleString()
                  : `${entry.value}%`}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="flex flex-col space-y-4">
      {/* Chart Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-slate-100">System Performance</h2>
            {isLive && (
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono">
                Streaming 2s
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">
            p95 Latency (ms) & Throughput (req/min) over time
          </p>
        </div>

        {/* Series Controls & Range selector */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Series Toggle Buttons */}
          <div className="flex items-center bg-slate-950 border border-slate-800/80 rounded-md p-1 gap-1">
            <button
              onClick={() => toggleSeries('responseTime')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors flex items-center gap-1.5 ${
                seriesVisibility.responseTime
                  ? 'bg-brand-600/20 text-brand-300 border border-brand-500/40'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              Latency (ms)
            </button>

            <button
              onClick={() => toggleSeries('requestVolume')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors flex items-center gap-1.5 ${
                seriesVisibility.requestVolume
                  ? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Volume
            </button>

            <button
              onClick={() => toggleSeries('errorRate')}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors flex items-center gap-1.5 ${
                seriesVisibility.errorRate
                  ? 'bg-rose-600/20 text-rose-300 border border-rose-500/40'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              Error %
            </button>
          </div>

          {/* Time Range Pills */}
          <div className="flex items-center bg-slate-950 border border-slate-800/80 rounded-md p-1 gap-1">
            {timeRanges.map((tr) => (
              <button
                key={tr.id}
                onClick={() => setTimeRange(tr.id)}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                  timeRange === tr.id
                    ? 'bg-slate-800 text-slate-100 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chart Canvas */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorError" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
            <XAxis
              dataKey="timeLabel"
              stroke="#64748B"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
            />
            <YAxis
              yAxisId="left"
              stroke="#64748B"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
              tickFormatter={(v) => `${v}ms`}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#64748B"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />

            <Tooltip content={<CustomTooltip />} />

            {seriesVisibility.responseTime && (
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="responseTime"
                name="Response Time"
                stroke="#6366F1"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorLatency)"
                isAnimationActive={false}
              />
            )}

            {seriesVisibility.requestVolume && (
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="requestVolume"
                name="Request Volume"
                stroke="#06B6D4"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorVolume)"
                isAnimationActive={false}
              />
            )}

            {seriesVisibility.errorRate && (
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="errorRate"
                name="Error Rate"
                stroke="#EF4444"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorError)"
                isAnimationActive={false}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
