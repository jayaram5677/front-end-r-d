import React, { useState } from 'react';
import { Search, Bell, Zap, Pause, CheckCircle2 } from 'lucide-react';
import { TimeRange } from '../../types';
import { useData } from '../../context/DataContext';

interface HeaderProps {
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const {
    timeRange,
    setTimeRange,
    isLive,
    toggleLive,
    alerts,
    acknowledgeAllAlerts,
    simulateSpike,
    isBackendConnected
  } = useData();

  const [showNotifications, setShowNotifications] = useState(false);
  const unacknowledgedCount = alerts.filter((a) => !a.acknowledged).length;

  const timeRanges: { id: TimeRange; label: string }[] = [
    { id: '1h', label: '1H' },
    { id: '6h', label: '6H' },
    { id: '24h', label: '24H' },
    { id: '7d', label: '7D' },
  ];

  return (
    <header className="h-16 bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800/80 px-4 md:px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Search Bar Trigger */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 text-xs md:text-sm w-44 md:w-64 transition-colors"
        >
          <Search className="w-4 h-4 text-slate-500 shrink-0" />
          <span className="truncate">Search services, incidents...</span>
          <kbd className="hidden sm:inline-block ml-auto text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono border border-slate-700">
            ⌘K
          </kbd>
        </button>

        {/* Demo Controller: Simulate Spike */}
        <button
          onClick={simulateSpike}
          title="Trigger synthetic latency & alert spike for demoing"
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-brand-600/10 border border-brand-500/30 text-brand-300 hover:bg-brand-600/20 text-xs font-medium transition-all"
        >
          <Zap className="w-3.5 h-3.5 text-brand-400 animate-pulse" />
          <span>Simulate Load Spike</span>
        </button>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-3">
        {/* Backend Connectivity Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono">
          <span className={`w-2 h-2 rounded-full ${isBackendConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
          <span className="text-slate-300">{isBackendConnected ? 'Express SSE Connected' : 'Client Mode'}</span>
        </div>

        {/* Live Badge Controller */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-md p-1">
          <button
            onClick={toggleLive}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-all ${
              isLive
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isLive ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Live Streaming</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3 text-amber-400" />
                <span>Paused</span>
              </>
            )}
          </button>
        </div>

        {/* Time-Range Selector */}
        <div className="hidden sm:flex items-center bg-slate-900 border border-slate-800 rounded-md p-1 space-x-1">
          {timeRanges.map((tr) => (
            <button
              key={tr.id}
              onClick={() => setTimeRange(tr.id)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                timeRange === tr.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {tr.label}
            </button>
          ))}
        </div>

        {/* Notification Popover Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
            className="relative p-2 rounded-md bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unacknowledgedCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-mono font-bold flex items-center justify-center border-2 border-[#0F172A]">
                {unacknowledgedCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-lg shadow-xl py-2 z-50">
              <div className="flex items-center justify-between px-3 pb-2 border-b border-slate-800">
                <span className="text-xs font-semibold text-slate-200">Alert Notifications</span>
                {unacknowledgedCount > 0 && (
                  <button
                    onClick={acknowledgeAllAlerts}
                    className="text-[11px] text-brand-400 hover:underline flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3" /> Clear all
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/50">
                {alerts.length === 0 ? (
                  <p className="text-xs text-slate-500 p-4 text-center">No recent alerts</p>
                ) : (
                  alerts.slice(0, 5).map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3 text-xs flex flex-col gap-1 transition-colors ${
                        alert.acknowledged ? 'opacity-60 bg-slate-900' : 'bg-slate-850/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-200">{alert.serviceName}</span>
                        <span className="text-[10px] text-slate-500">{alert.timestamp}</span>
                      </div>
                      <p className="text-slate-300 text-[11px] line-clamp-2">{alert.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
