import React from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getSeverityColors } from '../../utils/formatters';

export const AlertFeed: React.FC = () => {
  const { alerts, acknowledgeAlert } = useData();

  const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged);

  return (
    <Card className="flex flex-col space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-400" />
          <h2 className="text-base font-semibold text-slate-100">Live Alert Feed</h2>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          {unacknowledgedAlerts.length} Unacknowledged
        </span>
      </div>

      {unacknowledgedAlerts.length === 0 ? (
        <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium text-slate-200">All alerts acknowledged</p>
          <p className="text-xs text-slate-500 max-w-xs">
            Infrastructure operating within normal SLA thresholds.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
          {unacknowledgedAlerts.map((alert) => {
            const sevColors = getSeverityColors(alert.severity);
            return (
              <div
                key={alert.id}
                className="p-3 rounded-lg bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors hover:border-slate-700"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider shrink-0 mt-0.5 border ${sevColors.bg} ${sevColors.text} ${sevColors.border}`}
                  >
                    {alert.severity}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-200">
                        {alert.serviceName}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {alert.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">{alert.message}</p>
                    <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 mt-1">
                      <span>Threshold: {alert.threshold}</span>
                      <span>Current: <strong className="text-rose-400">{alert.currentValue}</strong></span>
                    </div>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  icon={<CheckCircle2 className="w-3.5 h-3.5" />}
                  onClick={() => acknowledgeAlert(alert.id)}
                  className="shrink-0 self-end sm:self-center"
                >
                  Ack
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
};
