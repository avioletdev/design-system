import React from 'react';
import clsx from 'clsx';

export interface BreakdownBarItem {
    value: number;
    color: string;
    label?: string;
    title?: string;
    textClassName?: string;
}

export interface BreakdownBarProps {
    items: BreakdownBarItem[];
    total: number;
    className?: string;
    height?: string;
    showLabels?: boolean;
}

/**
 * BreakdownBar Component
 * 
 * A reusable progress bar that shows a breakdown of multiple values.
 */
export const BreakdownBar: React.FC<BreakdownBarProps> = ({
    items,
    total,
    className,
    height = "h-4",
    showLabels = true
}) => {
    return (
        <div className={clsx(
            "w-full bg-stone-100 rounded-full overflow-hidden flex",
            height,
            className
        )}>
            {items.map((item, index) => {
                const percentage = (item.value / total) * 100;
                if (percentage <= 0) return null;

                return (
                    <div
                        key={index}
                        className={clsx(
                            "h-full flex items-center justify-center text-[10px] font-medium transition-all duration-500",
                            item.color,
                            item.textClassName
                        )}
                        style={{ width: `${percentage}%` }}
                        title={item.title || `${item.label}: ${item.value}`}
                    >
                        {showLabels && item.label && percentage > 5 && item.label}
                    </div>
                );
            })}
        </div>
    );
};
