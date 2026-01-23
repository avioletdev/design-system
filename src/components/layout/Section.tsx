import React from 'react';
import clsx from 'clsx';

export interface SectionProps {
    title: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
    variant?: 'default' | 'highlighted';
    className?: string;
}

/**
 * Section Component
 * 
 * A boxed container with a header for grouping content.
 */
export const Section: React.FC<SectionProps> = ({ 
    title, 
    icon, 
    children, 
    variant = 'default',
    className
}) => {
    return (
        <div className={clsx(
            "rounded-xl border overflow-hidden mb-4 shadow-sm",
            variant === 'default' ? "bg-white border-stone-200" : "bg-amber-50 border-amber-100",
            className
        )}>
            <div className={clsx(
                "px-4 py-3 border-b flex items-center gap-2",
                variant === 'default' ? "bg-stone-50 border-stone-100" : "bg-amber-100/50 border-amber-200"
            )}>
                {icon && (
                    <span className={clsx(
                        variant === 'default' ? "text-indigo-500" : "text-amber-600"
                    )}>
                        {icon}
                    </span>
                )}
                <h3 className={clsx(
                    "font-semibold",
                    variant === 'default' ? "text-stone-800" : "text-amber-900"
                )}>
                    {title}
                </h3>
            </div>
            <div className={clsx(
                "px-4 py-2 divide-y",
                variant === 'default' ? "divide-stone-100" : "divide-amber-100"
            )}>
                {children}
            </div>
        </div>
    );
};
