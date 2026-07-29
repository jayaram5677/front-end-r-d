import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { AlertTriangle, Plus, ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getSeverityColors } from '../../utils/formatters';

export const IncidentTimeline: React.FC = () => {
  const { incidents, setSelectedIncident, setIsCreateIncidentOpen } = useData();
  const [statusFilter, setStatusFilter] = useState<'all' | 'investigating' | 'monitoring' | 'resolved'>('all');

  const filteredIncidents = incidents.filter(
    (inc) => statusFilter === 'all' || inc.status === statusFilter
  );

  return (
    <div className="space-y-4">
      {/* Header & New Incident Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Active & Past Incidents
          </h2>
          <p className="text-xs text-slate-400">
            Real-time incident response, root cause timeline, and post-mortems
          </p>
        </div>

        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setIsCreateIncidentOpen(true)}
        >
          Declare Incident
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-1 rounded-md w-fit">
        {(['all', 'investigating', 'monitoring', 'resolved'] as const).map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1 rounded text-xs font-medium capitalize transition-colors ${
              statusFilter === st
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Incidents Timeline Stream */}
      <div className="space-y-3">
        {filteredIncidents.map((inc) => {
          const sevColors = getSeverityColors(inc.severity);
          return (
            <Card
              key={inc.id}
              hoverEffect
              onClick={() => setSelectedIncident(inc)}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-l-4 border-l-amber-500"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase border ${sevColors.bg} ${sevColors.text} ${sevColors.border}`}
                  >
                    {inc.severity}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{inc.id}</span>
                  <h3 className="text-sm font-semibold text-slate-100">{inc.title}</h3>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2">{inc.description}</p>

                <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 font-mono pt-1">
                  <span>Service: <strong className="text-slate-200 font-sans">{inc.affectedServiceName}</strong></span>
                  <span>Opened: {inc.createdAt}</span>
                  <span>Commander: {inc.commander.name}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border ${
                    inc.status === 'resolved'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : inc.status === 'monitoring'
                      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'
                  }`}
                >
                  {inc.status}
                </span>

                <ArrowRight className="w-4 h-4 text-slate-500" />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
