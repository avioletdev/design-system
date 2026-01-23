import React from 'react';
import { clsx } from 'clsx';

export interface QuickAddButtonProps {
    /** Emoji or icon string */
    emoji?: string;
    /** Custom icon component */
    icon?: React.ReactNode;
    /** Display name */
    label: string;
    /** Duration or metric string (e.g. "15m") */
    metric?: string | number;
    /** Click handler */
    onClick: () => void;
    /** Additional CSS classes */
    className?: string;
}

/**
 * QuickAddButton Component
 * 
 * A compact, pill-style button often used for quick additions or presets.
 */
export const QuickAddButton: React.FC<QuickAddButtonProps> = ({
    emoji,
    icon,
    label,
    metric,
    onClick,
    className
}) => (
    <button
        onClick={onClick}
        className={clsx(
            "px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-600",
            "hover:bg-stone-50 hover:border-stone-300 transition-all flex items-center gap-2 shrink-0",
            className
        )}
    >
        {emoji && <span>{emoji}</span>}
        {icon && <span className="text-stone-400">{icon}</span>}
        <span>{label}</span>
        {metric && <span className="text-stone-400">{typeof metric === 'number' ? `${metric}m` : metric}</span>}
    </button>
);
