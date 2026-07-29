import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Sparkline } from '../common/Sparkline';
import { Server, ChevronRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { formatLatency, formatPercent } from '../../utils/formatters';

export const ServiceHealthGrid: React.FC = () => {
  const { services, setSelectedService } = useData();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <Server className="w-4 h-4 text-brand-400" />
            Service Health Status
          </h2>
          <p className="text-xs text-slate-400">
            Real-time status, latency, and uptime across production clusters
          </p>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          {services.filter((s) => s.status === 'healthy').length} / {services.length} Healthy
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((svc) => (
          <Card
            key={svc.id}
            hoverEffect
            onClick={() => setSelectedService(svc)}
            className="flex flex-col justify-between space-y-3 relative group"
          >
            {/* Header: Service Name & Category */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-slate-100 group-hover:text-brand-300 transition-colors">
                    {svc.name}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {svc.category} · {svc.region}
                </p>
              </div>
              <Badge status={svc.status} />
            </div>

            {/* Middle Metrics */}
            <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800/60 font-mono text-xs">
              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-sans">
                  Latency
                </span>
                <span
                  className={`font-semibold ${
                    svc.latencyMs > 200 ? 'text-amber-400 font-bold' : 'text-slate-200'
                  }`}
                >
                  {formatLatency(svc.latencyMs)}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-sans">
                  Uptime
                </span>
                <span className="text-slate-200">{formatPercent(svc.uptimePct)}</span>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-sans">
                  Error %
                </span>
                <span
                  className={`font-semibold ${
                    svc.errorRatePct > 0.5 ? 'text-rose-400 font-bold' : 'text-slate-200'
                  }`}
                >
                  {formatPercent(svc.errorRatePct)}
                </span>
              </div>
            </div>

            {/* Footer Sparkline & Action */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <Sparkline
                  data={svc.sparkline}
                  color={svc.status === 'healthy' ? '#10B981' : '#F59E0B'}
                  width={60}
                  height={20}
                />
                <span className="text-[10px] text-slate-500 font-mono">10m trend</span>
              </div>

              <span className="text-xs text-brand-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Inspect <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
