import React from 'react';
import { ServiceTable } from '../components/services/ServiceTable';
import { Server } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800/80 pb-4">
        <h1 className="text-xl md:text-2xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
          <Server className="w-6 h-6 text-brand-400" />
          Production Services
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Monitor service availability, deployment builds, region distribution, and response time metrics
        </p>
      </div>

      <ServiceTable />
    </div>
  );
};
