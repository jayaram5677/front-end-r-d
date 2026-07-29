import React, { useState } from 'react';
import { IncidentTimeline } from '../components/incidents/IncidentTimeline';
import { AlertTriangle, X } from 'lucide-react';
import { Button } from '../components/common/Button';
import { useData } from '../context/DataContext';

export const IncidentsPage: React.FC = () => {
  const { isCreateIncidentOpen, setIsCreateIncidentOpen, createNewIncident, services } = useData();
  const [title, setTitle] = useState('');
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high' | 'critical'>('high');
  const [serviceId, setServiceId] = useState(services[0]?.id || 'api-gateway');
  const [description, setDescription] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createNewIncident(title.trim(), severity, serviceId, description.trim());
    setTitle('');
    setDescription('');
    setIsCreateIncidentOpen(false);
  };

  return (
    <div className="space-y-6">
      <IncidentTimeline />

      {/* Modal for declaring new incident */}
      {isCreateIncidentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0F172A] border border-slate-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
              <div className="flex items-center gap-2 text-slate-100 font-semibold">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Declare New Incident
              </div>
              <button
                onClick={() => setIsCreateIncidentOpen(false)}
                className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="p-4 space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-medium block">Incident Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. High latency on Authentication Service"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-slate-100 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-medium block">Severity Level</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-slate-100 focus:outline-none focus:border-brand-500"
                  >
                    <option value="low">Low (Minor)</option>
                    <option value="medium">Medium (Degraded)</option>
                    <option value="high">High (Major)</option>
                    <option value="critical">Critical (Outage)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-medium block">Affected Service</label>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-slate-100 focus:outline-none focus:border-brand-500"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-medium block">Initial Summary & Impact</label>
                <textarea
                  rows={3}
                  placeholder="Provide initial details about customer impact or alert triggers..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md p-3 text-slate-100 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsCreateIncidentOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Declare Incident
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
