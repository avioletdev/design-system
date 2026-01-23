import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export interface WorkItemCardProps {
    /** The main title of the item */
    title: string;
    /** Supporting text, e.g. author or description */
    subtitle?: string;
    /** Status indicator, typically a Chip component */
    statusBadge?: React.ReactNode;
    /** Secondary metric, typically a MetricBadge component */
    metricBadge?: React.ReactNode;
    /** Action icons/buttons displayed on hover or in footer */
    actions?: React.ReactNode;
    /** Whether the item is archived (dimmed style) */
    isArchived?: boolean;
    /** Whether the item is completed (strikethrough style) */
    isCompleted?: boolean;
    /** The visual style of the card */
    variant?: 'backlog' | 'reading' | 'compact';
    /** Optional project indicator (e.g. specialized selector or chip) */
    projectElement?: React.ReactNode;
    /** Core click handler */
    onClick?: () => void;
    className?: string;
}

/**
 * WorkItemCard Component
 * 
 * A generalized card for tasks, reading items, and backlog ideas.
 * Supports multiple layouts and states (archived, completed).
 */
export const WorkItemCard: React.FC<WorkItemCardProps> = ({
    title,
    subtitle,
    statusBadge,
    metricBadge,
    actions,
    isArchived,
    isCompleted,
    variant = 'reading',
    projectElement,
    onClick,
    className
}) => {
    const isReading = variant === 'reading';
    const isBacklog = variant === 'backlog';
    const isCompact = variant === 'compact';

    return (
        <motion.div 
            whileHover={{ y: -2 }}
            onClick={onClick}
            className={clsx(
                'group relative transition-all cursor-pointer border',
                // Spacing and Padding
                isBacklog ? 'p-3 rounded-xl' : 'p-5 rounded-2xl',
                // Background & Border
                'bg-white border-stone-200 shadow-sm',
                'hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/20',
                isArchived && 'opacity-60 grayscale-[0.5]',
                className
            )}
        >
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                    {/* Header: Status/Pills */}
                    {(statusBadge || isReading) && statusBadge && (
                        <div className="mb-2">
                            {statusBadge}
                        </div>
                    )}

                    {/* Title */}
                    <h4 className={clsx(
                        'font-extrabold tracking-tight transition-colors leading-snug truncate',
                        isBacklog ? 'text-sm' : 'text-lg',
                        isCompleted ? 'text-stone-400 line-through' : 'text-stone-800 group-hover:text-indigo-600'
                    )}>
                        {title}
                    </h4>

                    {/* Subtitle */}
                    {subtitle && !isCompact && (
                        <p className="text-sm font-medium text-stone-500 mt-1 truncate">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Right Side: Metrics/Fixed Actions */}
                {metricBadge && (
                    <div className="shrink-0">
                        {metricBadge}
                    </div>
                )}
            </div>

            {/* Footer Area (Projects, Dynamic Actions) */}
            {!isCompact && (isReading || isBacklog) && (
                <div className={clsx(
                    "flex justify-between items-center mt-4 transition-all",
                    isReading && "pt-4 border-t border-stone-50"
                )}>
                    <div className="flex items-center gap-4 flex-1">
                        {projectElement}
                    </div>

                    <div className={clsx(
                        "flex items-center gap-2 transition-all",
                        isReading ? "opacity-0 group-hover:opacity-100" : "opacity-0 group-hover:opacity-100"
                    )}>
                        {actions}
                    </div>
                </div>
            )}
            
            {/* Background Accent for Backlog variants */}
            {isBacklog && (
                <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {actions}
                </div>
            )}
        </motion.div>
    );
};
