import React from 'react';
import { clsx } from 'clsx';
import { Flame } from 'lucide-react';
import { Tooltip } from './Tooltip';

export interface StreakCounterProps {
  /** Current streak count */
  count: number;
  /** Whether the streak is historically active/high */
  isPremium?: boolean;
  /** Optional tooltip content */
  tooltip?: string;
  /** Additional CSS classes */
  className?: string;
}

/**
 * StreakCounter Component
 * 
 * A specialized badge for displaying gamified streaks with a flame icon.
 */
export const StreakCounter: React.FC<StreakCounterProps> = ({ 
  count, 
  isPremium = false,
  tooltip,
  className 
}) => {
  if (count <= 0) return null;

  const content = (
    <div 
      className={clsx(
        "flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-black border transition-all cursor-help",
        isPremium 
          ? "bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100 shadow-sm shadow-indigo-100/50" 
          : "bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100",
        className
      )}
    >
      <Flame size={14} fill="currentColor" className={isPremium ? "text-indigo-500" : "text-orange-500"} />
      <span>{count}</span>
    </div>
  );

  if (tooltip || count > 0) {
    return (
      <Tooltip content={tooltip || `Current Streak: ${count} days`}>
        {content}
      </Tooltip>
    );
  }

  return content;
};
