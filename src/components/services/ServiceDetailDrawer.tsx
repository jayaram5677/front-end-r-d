import React from 'react';
import { X, Server, RefreshCw, Terminal } from 'lucide-react';
import { Service } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Sparkline } from '../common/Sparkline';
import { useData } from '../../context/DataContext';
import { formatLatency, formatPercent } from '../../utils/formatters';

interface ServiceDetailDrawerProps {
  service: Service;
  onClose: () => void;
}

export const ServiceDetailDrawer: React.FC<ServiceDetailDrawerProps> = ({
  service,
  onClose,
}) => {
  const { restartService } = useData();

  // Simulated log tail output
  const logs = [
    `[INFO] 2026-07-26T22:45:01.002Z ${service.name} worker pool initialized.`,
    `[INFO] 2026-07-26T22:48:12.184Z Incoming HTTP/2 connection from edge router.`,
    service.status === 'warning'
      ? `[WARN] 2026-07-26T22:50:44.892Z Connection pool exhaustion: 84/100 active leases.`
      : `[INFO] 2026-07-26T22:51:00.010Z Healthcheck OK. Latency ${service.latencyMs}ms.`,
    `[INFO] 2026-07-26T22:52:19.412Z Metrics flushed to telemetry collector.`
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-[#0F172A] border-l border-slate-800 shadow-2xl flex flex-col h-full overflow-hidden">
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-100">{service.name}</h2>
              <p className="text-xs text-slate-400">
                {service.category} · {service.region} · {service.version}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Status Banner */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800">
            <div>
              <span className="text-xs text-slate-400 block">Current Status</span>
              <div className="mt-1">
                <Badge status={service.status} />
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              icon={<RefreshCw className="w-3.5 h-3.5" />}
              onClick={() => restartService(service.id)}
            >
              Restart Service
            </Button>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Overview
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800/60">
              {service.description}
            </p>
          </div>

          {/* Core Metrics Grid */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Performance Metrics
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 uppercase">p95 Latency</span>
                <p className="text-base font-mono font-bold text-slate-100 mt-1">
                  {formatLatency(service.latencyMs)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 uppercase">Uptime SLO</span>
                <p className="text-base font-mono font-bold text-slate-100 mt-1">
                  {formatPercent(service.uptimePct)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 uppercase">Error Rate</span>
                <p className="text-base font-mono font-bold text-slate-100 mt-1">
                  {formatPercent(service.errorRatePct)}
                </p>
              </div>
            </div>
          </div>

          {/* Latency Trend */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                10-Minute Latency Spark
              </h3>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
              <Sparkline data={service.sparkline} color="#6366F1" width={380} height={60} />
            </div>
          </div>

          {/* Dependencies */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Upstream Dependencies
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.dependencies.length > 0 ? (
                service.dependencies.map((dep) => (
                  <span
                    key={dep}
                    className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
                  >
                    {dep}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-500 italic">None (Root Infrastructure)</span>
              )}
            </div>
          </div>

          {/* Simulated Log Stream */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-brand-400" />
                Live Log Tail
              </h3>
              <span className="text-[10px] text-emerald-400 font-mono">Tail -f</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1 overflow-x-auto text-slate-300">
              {logs.map((line, idx) => (
                <div key={idx} className="leading-tight">
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
