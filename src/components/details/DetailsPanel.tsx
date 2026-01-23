/**
 * DetailsPanel Component
 * 
 * A flexible details/modal layout with header, content area, and footer.
 */

import React from 'react';
import { clsx } from 'clsx';

// ============================================================================
// Header Component
// ============================================================================

export interface DetailsPanelHeaderProps {
    /** Main title */
    title: string;
    /** Whether title is editable */
    isEditing?: boolean;
    /** Called when title changes (if editable) */
    onTitleChange?: (title: string) => void;
    /** Icon component to display */
    icon?: React.ReactNode;
    /** Chips/badges to display below title */
    chips?: React.ReactNode;
    /** Actions in the top right */
    actions?: React.ReactNode;
    className?: string;
}

export const DetailsPanelHeader: React.FC<DetailsPanelHeaderProps> = ({
    title,
    isEditing,
    onTitleChange,
    icon,
    chips,
    actions,
    className
}) => {
    return (
        <header className={clsx("p-6 md:p-8 pb-4 md:pb-6 bg-white shrink-0", className)}>
            <div className="flex items-start justify-between gap-4 md:gap-6">
                <div className="flex items-center gap-4 md:gap-5 flex-1 min-w-0">
                    {icon && (
                         <div className="flex justify-center items-center w-12 h-12 md:w-16 md:h-16 rounded-[1.2rem] md:rounded-[1.5rem] shadow-sm bg-stone-50 text-stone-600 shrink-0">
                            {icon}
                        </div>
                    )}
                    <div className="flex-1 min-w-0">
                         {isEditing && onTitleChange ? (
                            <input 
                                value={title} 
                                onChange={(e) => onTitleChange(e.target.value)} 
                                className='text-xl md:text-3xl font-black text-stone-800 bg-transparent border-none border-b-2 border-indigo-100 focus:border-indigo-500 p-0 focus:ring-0 w-full outline-none leading-none' 
                                autoFocus 
                            />
                        ) : (
                            <h2 className="text-xl md:text-3xl font-black text-stone-900 tracking-tight leading-none truncate">
                                {title}
                            </h2>
                        )}
                        {chips && <div className="flex flex-wrap gap-2 mt-2">{chips}</div>}
                    </div>
                </div>
                {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
            </div>
        </header>
    );
};

// ============================================================================
// Footer Component
// ============================================================================

export interface DetailsPanelFooterProps {
    children: React.ReactNode;
    className?: string;
}

export const DetailsPanelFooter: React.FC<DetailsPanelFooterProps> = ({ 
    children, 
    className 
}) => (
    <div className={clsx("p-4 md:p-6 bg-stone-50 border-t border-stone-100 flex items-center justify-between gap-4", className)}>
        {children}
    </div>
);

// ============================================================================
// Main Panel Container
// ============================================================================

export interface DetailsPanelProps {
    children: React.ReactNode;
    className?: string;
    /** Optional color for the top accent bar (e.g. from project color) */
    accentBarColor?: string;
}

export const DetailsPanel: React.FC<DetailsPanelProps> = ({ 
    children, 
    className,
    accentBarColor
}) => (
    <div className={clsx("flex flex-col h-full bg-white relative", className)}>
        {accentBarColor && (
            <div 
                className="absolute top-0 left-0 right-0 h-1.5 z-50" 
                style={{ backgroundColor: accentBarColor }} 
            />
        )}
        {children}
    </div>
);

// Content area with scroll
export const DetailsPanelContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
    children, 
    className 
}) => (
    <div className={clsx("flex-1 overflow-y-auto p-4 md:p-8 space-y-8", className)}>
        {children}
    </div>
);
