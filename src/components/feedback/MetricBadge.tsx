import React from 'react';
import { clsx } from 'clsx';
import { Tooltip } from './Tooltip';
import type { LucideIcon } from 'lucide-react';

export interface MetricBadgeProps {
  /** Icon component to display */
  icon: LucideIcon;
  /** Value to display (e.g. "15m") */
  value: string | number;
  /** Optional title for tooltip */
  title?: string;
  /** Visual variant */
  variant?: 'default' | 'minimal' | 'warning' | 'success' | 'info';
  /** Additional CSS classes */
  className?: string;
  /** Whether to uppercase the text */
  uppercase?: boolean;
  /** Icon size */
  iconSize?: number;
}

/**
 * MetricBadge Component
 * 
 * A small, high-density badge for displaying metrics (time, distance, etc.)
 * with an icon and optional tooltip.
 */
export const MetricBadge: React.FC<MetricBadgeProps> = ({ 
  icon: Icon, 
  value, 
  title, 
  variant = 'default',
  className,
  uppercase = false,
  iconSize = 10
}) => {
  const variantStyles = {
    default: "bg-stone-100 text-stone-600 border-stone-200",
    minimal: "bg-transparent text-stone-500 border-transparent",
    warning: "bg-amber-100/50 text-amber-700 border-amber-200/30",
    success: "bg-emerald-100/50 text-emerald-700 border-emerald-200/30",
    info: "bg-indigo-50 text-indigo-600 border-indigo-100",
  };

  const content = (
    <span 
      className={clsx(
        "shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded border transition-colors tracking-tight",
        uppercase && "uppercase",
        variantStyles[variant],
        className
      )}
    >
      <Icon size={iconSize} />
      <span>{value}</span>
    </span>
  );

  if (title) {
    return (
      <Tooltip content={title}>
        {content}
      </Tooltip>
    );
  }

  return content;
};
