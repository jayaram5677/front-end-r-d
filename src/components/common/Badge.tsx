import React from 'react';
import { HealthStatus } from '../../types';
import { getStatusBadgeColors } from '../../utils/formatters';

interface BadgeProps {
  status?: HealthStatus;
  children?: React.ReactNode;
  variant?: 'default' | 'outline' | 'dot';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, children, className = '' }) => {
  if (status) {
    const colors = getStatusBadgeColors(status);
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors.bg} ${colors.text} ${colors.border} ${className}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
        <span className="capitalize">{status}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700/60 ${className}`}
    >
      {children}
    </span>
  );
};
