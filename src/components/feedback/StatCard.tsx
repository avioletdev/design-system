import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export interface StatCardProps {
    /** The numeric or text value to display prominently */
    value: string | number;
    /** Descriptive label for the value */
    label: string;
    /** Background color variant */
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'info';
    /** Optional icon to display beside the value */
    icon?: React.ReactNode;
    className?: string;
}

/**
 * StatCard Component
 * 
 * High-density cards for displaying metrics, counters, and key data points.
 * Optimized for grid layouts like dashboards.
 */
export const StatCard: React.FC<StatCardProps> = ({
    value,
    label,
    variant = 'default',
    icon,
    className
}) => {
    const variants = {
        default: 'bg-stone-50 text-stone-700 border-stone-100',
        primary: 'bg-indigo-50 text-indigo-700 border-indigo-100',
        success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
        warning: 'bg-amber-50 text-amber-700 border-amber-100',
        info: 'bg-blue-50 text-blue-700 border-blue-100',
    };

    const labelColors = {
        default: 'text-stone-500',
        primary: 'text-indigo-500',
        success: 'text-emerald-500',
        warning: 'text-amber-500',
        info: 'text-blue-500',
    };

    return (
        <motion.div 
            whileHover={{ y: -2 }}
            className={clsx(
                'p-4 rounded-xl border text-center flex flex-col items-center justify-center transition-all',
                variants[variant],
                className
            )}
        >
            <div className="flex items-center gap-2 mb-1">
                {icon}
                <div className="text-2xl font-black tracking-tight">{value}</div>
            </div>
            <div className={clsx("text-[10px] font-bold uppercase tracking-wider", labelColors[variant])}>
                {label}
            </div>
        </motion.div>
    );
};
