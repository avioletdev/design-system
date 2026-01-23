import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export interface ProgressBarProps {
    /** Value between 0 and 100 (or specified max) */
    value: number;
    /** The maximum value, defaults to 100 */
    max?: number;
    /** Background color for the filled segment */
    barClassName?: string;
    /** Height variant */
    size?: 'sm' | 'md' | 'lg';
    /** Optional label to show above/beside the bar */
    label?: string;
    /** Optional secondary label (e.g. percentage or count) */
    secondaryLabel?: string;
    className?: string;
}

/**
 * ProgressBar Component
 * 
 * A simple, data-driven progress indicator. 
 * Supports smooth animations and multiple sizes.
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
    value,
    max = 100,
    barClassName = "bg-indigo-500",
    size = 'md',
    label,
    secondaryLabel,
    className
}) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    const heightClasses = {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-4'
    };

    return (
        <div className={clsx("w-full", className)}>
            {(label || secondaryLabel) && (
                <div className="flex justify-between items-end mb-2">
                    {label && <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">{label}</span>}
                    {secondaryLabel && <span className="text-xs font-black text-stone-700">{secondaryLabel}</span>}
                </div>
            )}
            <div className={clsx(
                "w-full bg-stone-100 rounded-full overflow-hidden",
                heightClasses[size]
            )}>
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={clsx("h-full", barClassName)}
                />
            </div>
        </div>
    );
};
