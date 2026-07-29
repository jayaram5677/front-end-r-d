import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Sliders, Zap, Check } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const SettingsView: React.FC = () => {
  const { simulateSpike, isLive, toggleLive } = useData();

  const [latencyThreshold, setLatencyThreshold] = useState(200);
  const [errorThreshold, setErrorThreshold] = useState(0.5);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Sliders className="w-5 h-5 text-brand-400" />
          Observability Engine Settings
        </h1>
        <p className="text-xs text-slate-400">
          Configure alert thresholds, notifications, telemetry rules, and demo simulation parameters
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Alert Thresholds Card */}
        <Card className="space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-base font-semibold text-slate-100">SLO & Alert Thresholds</h2>
            <p className="text-xs text-slate-400">Triggers automatic alert notifications when breached</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium block">
                Latency Alert Threshold (p95 ms)
              </label>
              <input
                type="number"
                value={latencyThreshold}
                onChange={(e) => setLatencyThreshold(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-slate-100 font-mono focus:outline-none focus:border-brand-500"
              />
              <span className="text-[10px] text-slate-500 block">Default: 200 ms</span>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300 font-medium block">
                Error Rate Alert Threshold (%)
              </label>
              <input
                type="number"
                step="0.05"
                value={errorThreshold}
                onChange={(e) => setErrorThreshold(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-2 text-slate-100 font-mono focus:outline-none focus:border-brand-500"
              />
              <span className="text-[10px] text-slate-500 block">Default: 0.50%</span>
            </div>
          </div>
        </Card>

        {/* Live Simulation Controls */}
        <Card className="space-y-4 border-brand-500/20 bg-brand-900/10">
          <div className="border-b border-slate-800/80 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-brand-300 flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-400" />
                Live Interview & Demo Simulation Controls
              </h2>
              <p className="text-xs text-slate-400">
                Trigger real-time metric updates and synthetic incidents live during interviews
              </p>
            </div>
            <span className="text-[10px] font-mono bg-brand-500/20 text-brand-300 px-2 py-0.5 rounded border border-brand-500/30">
              Client-side Engine
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="primary"
              icon={<Zap className="w-4 h-4" />}
              onClick={simulateSpike}
            >
              Trigger Latency & Alert Spike
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={toggleLive}
            >
              {isLive ? 'Pause Live Telemetry Stream' : 'Resume Live Telemetry Stream'}
            </Button>
          </div>
        </Card>

        {/* Save Bar */}
        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary">
            Save Settings
          </Button>
          {saved && (
            <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
              <Check className="w-4 h-4" /> Settings updated successfully
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
