import React, { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronDown, ChevronRight } from 'lucide-react';

export interface SectionProps {
    title: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
    variant?: 'default' | 'highlighted' | 'ghost';
    className?: string;
    /** Whether the section can be collapsed */
    collapsible?: boolean;
    /** Initial collapsed state */
    defaultCollapsed?: boolean;
}

/**
 * Section Component
 * 
 * A boxed container with a header for grouping content.
 * Supports highlighted and ghost variants, and collapsible behavior.
 */
export const Section: React.FC<SectionProps> = ({ 
    title, 
    icon, 
    children, 
    variant = 'default',
    className,
    collapsible = false,
    defaultCollapsed = false
}) => {
    const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

    const toggleCollapse = () => {
        if (collapsible) setIsCollapsed(!isCollapsed);
    };

    return (
        <div className={clsx(
            "rounded-xl border overflow-hidden mb-4 shadow-sm transition-all",
            variant === 'default' && "bg-white border-stone-200",
            variant === 'highlighted' && "bg-amber-50 border-amber-100",
            variant === 'ghost' && "bg-transparent border-transparent shadow-none",
            className
        )}>
            <div 
                className={clsx(
                    "px-4 py-3 border-b flex items-center justify-between transition-colors",
                    variant === 'default' && "bg-stone-50 border-stone-100",
                    variant === 'highlighted' && "bg-amber-100/50 border-amber-200",
                    variant === 'ghost' && "bg-transparent border-stone-100",
                    collapsible && "cursor-pointer hover:bg-stone-100/50"
                )}
                onClick={toggleCollapse}
            >
                <div className="flex items-center gap-2">
                    {icon && (
                        <span className={clsx(
                            variant === 'highlighted' ? "text-amber-600" : "text-indigo-500"
                        )}>
                            {icon}
                        </span>
                    )}
                    <h3 className={clsx(
                        "font-bold text-sm uppercase tracking-wider",
                        variant === 'highlighted' ? "text-amber-900" : "text-stone-700"
                    )}>
                        {title}
                    </h3>
                </div>

                {collapsible && (
                    <div className="text-stone-400">
                        {isCollapsed ? <ChevronRight size={16} /> : <ChevronDown size={16} />}
                    </div>
                )}
            </div>
            {!isCollapsed && (
                <div className={clsx(
                    "px-4 py-3",
                    variant === 'default' && "divide-y divide-stone-50"
                )}>
                    {children}
                </div>
            )}
        </div>
    );
};
