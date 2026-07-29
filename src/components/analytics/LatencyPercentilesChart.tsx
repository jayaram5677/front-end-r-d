import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Card } from '../common/Card';

export const LatencyPercentilesChart: React.FC = () => {
  // Mock 24-point percentile data
  const data = [
    { time: '00:00', p50: 22, p90: 85, p95: 140, p99: 310 },
    { time: '02:00', p50: 20, p90: 80, p95: 135, p99: 290 },
    { time: '04:00', p50: 18, p90: 75, p95: 125, p99: 270 },
    { time: '06:00', p50: 25, p90: 95, p95: 160, p99: 340 },
    { time: '08:00', p50: 38, p90: 140, p95: 220, p99: 480 },
    { time: '10:00', p50: 42, p90: 165, p95: 260, p99: 520 },
    { time: '12:00', p50: 45, p90: 180, p95: 290, p99: 580 },
    { time: '14:00', p50: 40, p90: 150, p95: 240, p99: 490 },
    { time: '16:00', p50: 44, p90: 170, p95: 280, p99: 550 },
    { time: '18:00', p50: 52, p90: 210, p95: 340, p99: 680 },
    { time: '20:00', p50: 48, p90: 190, p95: 310, p99: 620 },
    { time: '22:00', p50: 30, p90: 110, p95: 180, p99: 380 },
  ];

  return (
    <Card className="flex flex-col space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <div>
          <h2 className="text-base font-semibold text-slate-100">Latency Distribution Percentiles</h2>
          <p className="text-xs text-slate-400">Comparing p50, p90, p95, and p99 tails across all edge locations</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="flex items-center gap-1 text-slate-300">
            <span className="w-2.5 h-0.5 bg-emerald-400" /> p50
          </span>
          <span className="flex items-center gap-1 text-slate-300">
            <span className="w-2.5 h-0.5 bg-brand-400" /> p90
          </span>
          <span className="flex items-center gap-1 text-slate-300">
            <span className="w-2.5 h-0.5 bg-amber-400" /> p95
          </span>
          <span className="flex items-center gap-1 text-slate-300">
            <span className="w-2.5 h-0.5 bg-rose-400" /> p99
          </span>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
            <XAxis dataKey="time" stroke="#64748B" fontSize={11} />
            <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `${v}ms`} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px' }}
            />
            <Line type="monotone" dataKey="p50" stroke="#10B981" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="p90" stroke="#6366F1" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="p95" stroke="#F59E0B" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="p99" stroke="#EF4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
