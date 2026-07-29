import React from 'react';
import {
  LayoutDashboard,
  Server,
  AlertTriangle,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  UserCheck
} from 'lucide-react';

export type PageView = 'overview' | 'services' | 'incidents' | 'analytics' | 'settings';

interface SidebarProps {
  activePage: PageView;
  onSelectPage: (page: PageView) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  unacknowledgedAlertsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapse,
  unacknowledgedAlertsCount,
}) => {
  const navItems = [
    { id: 'overview' as PageView, label: 'Overview', icon: LayoutDashboard },
    { id: 'services' as PageView, label: 'Services', icon: Server },
    {
      id: 'incidents' as PageView,
      label: 'Incidents',
      icon: AlertTriangle,
      badge: unacknowledgedAlertsCount > 0 ? unacknowledgedAlertsCount : undefined,
    },
    { id: 'analytics' as PageView, label: 'Analytics', icon: BarChart3 },
    { id: 'settings' as PageView, label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-30 flex flex-col bg-[#0F172A] border-r border-slate-800/80 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800/80 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-brand-600/20 border border-brand-500/40 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 text-brand-400" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-semibold text-slate-100 text-sm tracking-tight flex items-center gap-1.5">
                PulseWatch
                <span className="text-[10px] uppercase font-mono px-1 py-0.2 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  Pro
                </span>
              </span>
              <span className="text-[11px] text-slate-400">Observability Suite</span>
            </div>
          )}
        </div>

        <button
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          className="hidden md:flex p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-md transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-2.5 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectPage(item.id)}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all group relative ${
                isActive
                  ? 'bg-brand-600/15 text-brand-400 border border-brand-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-brand-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
              {!collapsed && <span>{item.label}</span>}

              {item.badge !== undefined && (
                <span
                  className={`ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                    isActive ? 'bg-brand-500 text-white' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Workspace Switcher & User Profile Footer */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-900/50 space-y-2 shrink-0">
        {!collapsed ? (
          <>
            <div className="p-2 rounded-md bg-slate-850 border border-slate-800 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2 overflow-hidden">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <div className="truncate">
                  <p className="font-semibold text-slate-200 truncate">Acme Production</p>
                  <p className="text-[10px] text-slate-400 truncate">us-east-1 · 6 Services</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-1 px-1">
              <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-semibold text-brand-300">
                <UserCheck className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs font-medium text-slate-200 truncate">Site Reliability</span>
                <span className="text-[10px] text-slate-400 truncate">sre-team@acme.com</span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex justify-center">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-semibold text-brand-300">
              SR
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
