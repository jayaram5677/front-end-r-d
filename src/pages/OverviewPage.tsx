import React from 'react';
import { KpiCards } from '../components/overview/KpiCards';
import { PerformanceChart } from '../components/overview/PerformanceChart';
import { ServiceHealthGrid } from '../components/overview/ServiceHealthGrid';
import { AlertFeed } from '../components/overview/AlertFeed';
import { RegionalTraffic } from '../components/overview/RegionalTraffic';

export const OverviewPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Executive Summary Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-100 tracking-tight">
            Infrastructure Overview
          </h1>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <span>Environment: <strong className="text-slate-200 font-medium">Production · us-east-1</strong></span>
            <span>•</span>
            <span className="text-slate-500 font-mono">Last updated just now</span>
          </p>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <KpiCards />

      {/* Main Performance Visualization */}
      <PerformanceChart />

      {/* Service Health Grid */}
      <ServiceHealthGrid />

      {/* Split Row: Alert Feed & Regional Traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AlertFeed />
        <RegionalTraffic />
      </div>
    </div>
  );
};
