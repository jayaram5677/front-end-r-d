import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Search } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { HealthStatus } from '../../types';
import { formatLatency, formatPercent, formatRequests } from '../../utils/formatters';

export const ServiceTable: React.FC = () => {
  const { services, setSelectedService } = useData();
  const [filterStatus, setFilterStatus] = useState<HealthStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = services.filter((svc) => {
    const matchesStatus = filterStatus === 'all' || svc.status === filterStatus;
    const matchesSearch =
      svc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      svc.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      svc.region.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-4">
      {/* Controls & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-3 rounded-lg">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search service name, category, region..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 p-1 rounded-md overflow-x-auto">
          {(['all', 'healthy', 'warning', 'critical'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-2.5 py-1 rounded text-xs font-medium capitalize transition-colors ${
                filterStatus === st
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Services Table Card */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 font-mono uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Service Name</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Region</th>
                <th className="py-3 px-4 text-right">Uptime</th>
                <th className="py-3 px-4 text-right">Latency (p95)</th>
                <th className="py-3 px-4 text-right">Error Rate</th>
                <th className="py-3 px-4 text-right">Throughput</th>
                <th className="py-3 px-4">Last Deployed</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredServices.map((svc) => (
                <tr
                  key={svc.id}
                  onClick={() => setSelectedService(svc)}
                  className="hover:bg-slate-850/60 transition-colors cursor-pointer group"
                >
                  <td className="py-3 px-4 font-sans">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-200 group-hover:text-brand-300">
                        {svc.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                        {svc.category}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-sans">
                    <Badge status={svc.status} />
                  </td>
                  <td className="py-3 px-4 text-slate-300">{svc.region}</td>
                  <td className="py-3 px-4 text-right text-slate-200">
                    {formatPercent(svc.uptimePct)}
                  </td>
                  <td className="py-3 px-4 text-right font-bold">
                    <span className={svc.latencyMs > 200 ? 'text-amber-400' : 'text-slate-200'}>
                      {formatLatency(svc.latencyMs)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={svc.errorRatePct > 0.5 ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                      {formatPercent(svc.errorRatePct)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-slate-300">
                    {formatRequests(svc.requestsPerMin)} /m
                  </td>
                  <td className="py-3 px-4 font-sans text-slate-400 text-[11px]">
                    {svc.lastDeployedAt}
                  </td>
                  <td className="py-3 px-4 text-center font-sans">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedService(svc);
                        }}
                      >
                        Inspect
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
