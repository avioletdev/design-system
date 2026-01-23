/**
 * Chip Component
 * 
 * A small status badge/chip for displaying state indicators.
 * Use for: status badges, state indicators, small labels.
 * 
 * Note: Different from Tag - Tag is for colored labels with many color options,
 * Chip is for status/state indicators with semantic variants.
 */

import React from 'react';
import { clsx } from 'clsx';

export interface ChipProps {
    children: React.ReactNode;
    variant?: 'default' | 'primary' | 'warning' | 'success' | 'danger' | 'sync';
    className?: string;
    /** Optional color for a dot indicator (e.g. for projects) */
    dotColor?: string;
    /** Border radius variant */
    rounded?: 'full' | 'lg';
}

const chipVariants = {
    default: 'bg-stone-50 text-stone-400 border border-stone-100',
    primary: 'bg-indigo-50 text-indigo-600 border border-indigo-100',
    warning: 'bg-amber-50 text-amber-600 border border-amber-100',
    success: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
    danger: 'bg-red-50 text-red-600 border border-red-100',
    sync: 'bg-indigo-50 text-indigo-600 border border-indigo-100',
};

const roundedStyles = {
    full: 'rounded-full',
    lg: 'rounded-lg',
};

export const Chip: React.FC<ChipProps> = ({ 
    children, 
    variant = 'default', 
    className, 
    dotColor,
    rounded = 'full'
}) => (
    <span className={clsx(
        'inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2.5 py-1',
        chipVariants[variant],
        roundedStyles[rounded],
        className
    )}>
        {dotColor && (
            <div 
                className="w-2 h-2 rounded-full shrink-0" 
                style={{ backgroundColor: dotColor }} 
            />
        )}
        {children}
    </span>
);
