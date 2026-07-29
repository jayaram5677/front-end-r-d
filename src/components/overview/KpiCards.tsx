import React from 'react';
import { Card } from '../common/Card';
import { Sparkline } from '../common/Sparkline';
import { ArrowUpRight, ArrowDownRight, Activity, Clock, AlertCircle, Zap } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { formatLatency, formatRequests } from '../../utils/formatters';

export const KpiCards: React.FC = () => {
  const { performanceData, services } = useData();

  // Compute live averages from performance data & services
  const latestMetric = performanceData[performanceData.length - 1] || {
    responseTime: 184,
    requestVolume: 12842,
    errorRate: 0.12,
  };

  const avgAvailability = (
    services.reduce((acc, s) => acc + s.uptimePct, 0) / services.length
  ).toFixed(2);

  // Sparkline data extractions
  const latencySpark = performanceData.map((p) => p.responseTime);
  const volumeSpark = performanceData.map((p) => p.requestVolume);
  const errorSpark = performanceData.map((p) => p.errorRate * 100);
  const availSpark = [99.94, 99.95, 99.96, 99.97, 99.98, 99.97, 99.98, 99.98];

  const cards = [
    {
      title: 'System Availability',
      value: `${avgAvailability}%`,
      change: '+0.02%',
      isPositive: true,
      icon: Activity,
      iconColor: 'text-emerald-400',
      sparkline: availSpark,
      sparkColor: '#10B981',
      subtitle: 'Target: 99.95% SLO',
    },
    {
      title: 'Avg. Response Time',
      value: formatLatency(latestMetric.responseTime),
      change: '-12 ms',
      isPositive: true, // lower latency is good
      icon: Clock,
      iconColor: 'text-brand-400',
      sparkline: latencySpark,
      sparkColor: '#6366F1',
      subtitle: 'p95 Latency across edge',
    },
    {
      title: 'Error Rate',
      value: `${latestMetric.errorRate.toFixed(2)}%`,
      change: '+0.04%',
      isPositive: latestMetric.errorRate < 0.5,
      icon: AlertCircle,
      iconColor: latestMetric.errorRate > 0.5 ? 'text-rose-400' : 'text-amber-400',
      sparkline: errorSpark,
      sparkColor: latestMetric.errorRate > 0.5 ? '#EF4444' : '#F59E0B',
      subtitle: 'Threshold: < 0.50%',
    },
    {
      title: 'Requests / min',
      value: formatRequests(latestMetric.requestVolume),
      change: '+8.4%',
      isPositive: true,
      icon: Zap,
      iconColor: 'text-cyan-400',
      sparkline: volumeSpark,
      sparkColor: '#06B6D4',
      subtitle: 'Peak: 18.4k req/min',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card key={idx} className="relative overflow-hidden group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Icon className={`w-4 h-4 ${card.iconColor}`} />
                {card.title}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 text-[11px] font-mono font-medium px-1.5 py-0.5 rounded ${
                  card.isPositive
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}
              >
                {card.isPositive ? (
                  <ArrowDownRight className="w-3 h-3" />
                ) : (
                  <ArrowUpRight className="w-3 h-3" />
                )}
                {card.change}
              </span>
            </div>

            <div className="flex items-baseline justify-between pt-1">
              <div>
                <span className="text-2xl font-bold font-mono tracking-tight text-slate-100">
                  {card.value}
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">{card.subtitle}</p>
              </div>

              <div className="shrink-0 pl-2">
                <Sparkline data={card.sparkline} color={card.sparkColor} width={72} height={28} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};
