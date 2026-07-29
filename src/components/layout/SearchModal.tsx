import React, { useEffect, useState } from 'react';
import { Search, Server, AlertTriangle, X, ChevronRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Service, Incident } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (service: Service) => void;
  onSelectIncident: (incident: Incident) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectService,
  onSelectIncident,
}) => {
  const { services, incidents } = useData();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled externally
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredServices = services.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase()) ||
      s.region.toLowerCase().includes(query.toLowerCase())
  );

  const filteredIncidents = incidents.filter(
    (inc) =>
      inc.title.toLowerCase().includes(query.toLowerCase()) ||
      inc.affectedServiceName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search services, incidents, regions, metrics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-sm font-medium"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-3 space-y-4 max-h-[60vh]">
          {/* Services Group */}
          {filteredServices.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 mb-1.5 flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5" /> Services ({filteredServices.length})
              </div>
              <div className="space-y-1">
                {filteredServices.map((svc) => (
                  <button
                    key={svc.id}
                    onClick={() => {
                      onSelectService(svc);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-800/80 text-left transition-colors group"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-200 group-hover:text-brand-300">
                        {svc.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {svc.category} · {svc.region} · {svc.latencyMs}ms latency
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-300 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Incidents Group */}
          {filteredIncidents.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2 mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Incidents ({filteredIncidents.length})
              </div>
              <div className="space-y-1">
                {filteredIncidents.map((inc) => (
                  <button
                    key={inc.id}
                    onClick={() => {
                      onSelectIncident(inc);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-800/80 text-left transition-colors group"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-200 group-hover:text-brand-300">
                        {inc.title}
                      </p>
                      <p className="text-xs text-slate-400">
                        {inc.id} · {inc.affectedServiceName} · Status: {inc.status}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-300 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredServices.length === 0 && filteredIncidents.length === 0 && (
            <div className="py-8 text-center text-slate-500 text-sm">
              No matching services or incidents found for "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
