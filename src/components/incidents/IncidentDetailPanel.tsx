import React, { useState } from 'react';
import { X, ShieldAlert, Send } from 'lucide-react';
import { Incident } from '../../types';
import { Button } from '../common/Button';
import { useData } from '../../context/DataContext';

interface IncidentDetailPanelProps {
  incident: Incident;
  onClose: () => void;
}

export const IncidentDetailPanel: React.FC<IncidentDetailPanelProps> = ({
  incident,
  onClose,
}) => {
  const { addIncidentUpdate } = useData();
  const [newUpdateMessage, setNewUpdateMessage] = useState('');

  const handleAddUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUpdateMessage.trim()) return;
    addIncidentUpdate(incident.id, newUpdateMessage.trim());
    setNewUpdateMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#0F172A] border border-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/60 flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-500">{incident.id}</span>
                <span className="px-2 py-0.5 text-[10px] uppercase font-mono font-bold rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  {incident.status}
                </span>
              </div>
              <h2 className="text-base font-semibold text-slate-100 mt-0.5">
                {incident.title}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Incident Commander Card */}
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={incident.commander.avatar}
                alt={incident.commander.name}
                className="w-9 h-9 rounded-full border border-slate-700 object-cover"
              />
              <div>
                <span className="text-xs text-slate-400 block">Incident Commander</span>
                <span className="text-xs font-semibold text-slate-200">
                  {incident.commander.name}
                </span>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">{incident.commander.email}</span>
          </div>

          {/* Description & Impact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <span className="text-[10px] text-slate-400 font-mono uppercase">Impact</span>
              <p className="text-xs text-slate-300 mt-1">{incident.impact}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <span className="text-[10px] text-slate-400 font-mono uppercase">Affected Component</span>
              <p className="text-xs font-semibold text-brand-300 mt-1">{incident.affectedServiceName}</p>
            </div>
          </div>

          {/* Timeline Feed */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Investigation Timeline
            </h3>

            <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {incident.timeline.map((item) => (
                <div key={item.id} className="relative group">
                  <div className="absolute -left-6 top-1.5 w-2.5 h-2.5 rounded-full bg-brand-500 ring-4 ring-[#0F172A]" />
                  <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-200">{item.author}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{item.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-300">{item.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Add Update Input Composer */}
        <form onSubmit={handleAddUpdate} className="p-3 border-t border-slate-800 bg-slate-900/80 flex gap-2">
          <input
            type="text"
            placeholder="Post a new status update to incident log..."
            value={newUpdateMessage}
            onChange={(e) => setNewUpdateMessage(e.target.value)}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-md px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
          <Button type="submit" variant="primary" size="sm" icon={<Send className="w-3.5 h-3.5" />}>
            Post Update
          </Button>
        </form>
      </div>
    </div>
  );
};
