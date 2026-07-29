import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverEffect = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-slate-900/90 backdrop-blur-md border border-slate-800/80 rounded-lg p-4 transition-all duration-200 ${
        hoverEffect ? 'hover:border-slate-700 hover:shadow-lg hover:shadow-brand-500/5 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
