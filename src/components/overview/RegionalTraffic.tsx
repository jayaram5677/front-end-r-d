import React from 'react';
import { Card } from '../common/Card';
import { Globe } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { formatLatency, formatRequests } from '../../utils/formatters';

export const RegionalTraffic: React.FC = () => {
  const { regionalTraffic } = useData();

  const totalReq = regionalTraffic.reduce((acc, r) => acc + r.requestRate, 0);

  return (
    <Card className="flex flex-col space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-cyan-400" />
          <h2 className="text-base font-semibold text-slate-100">Regional Traffic & Latency</h2>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          {formatRequests(totalReq)} total req/s
        </span>
      </div>

      <div className="space-y-3.5">
        {regionalTraffic.map((reg) => {
          const sharePct = ((reg.requestRate / totalReq) * 100).toFixed(1);
          return (
            <div key={reg.regionCode} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-base">{reg.flag}</span>
                  <div>
                    <span className="font-semibold text-slate-200">{reg.regionName}</span>
                    <span className="text-[10px] text-slate-500 block font-mono">
                      {reg.regionCode} · {reg.location}
                    </span>
                  </div>
                </div>

                <div className="text-right font-mono">
                  <span className="text-slate-200 font-medium">
                    {formatRequests(reg.requestRate)} req/s
                  </span>
                  <span className="text-[11px] text-slate-400 block">
                    {formatLatency(reg.avgLatencyMs)}
                  </span>
                </div>
              </div>

              {/* Share Progress Bar */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden flex">
                <div
                  className="bg-gradient-to-r from-brand-500 to-cyan-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${sharePct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
