/**
 * Metadata Layout Components
 */

import React from 'react';
import { clsx } from 'clsx';

import { Label } from '../inputs/Label';

export interface MetadataFieldProps {
    /** Icon to display on the left */
    icon: React.ReactNode;
    /** Label for the field */
    label: string;
    /** Field content */
    children: React.ReactNode;
    /** 
     * Visual variant. 
     * 'boxed' (default): bg-white with border and shadow.
     * 'minimal': no background or border, just icon and label.
     */
    variant?: 'boxed' | 'minimal';
    className?: string;
}

export const MetadataField: React.FC<MetadataFieldProps> = ({ 
    icon, 
    label, 
    children,
    variant = 'boxed',
    className
}) => {
    const isBoxed = variant === 'boxed';

    return (
        <div className={clsx(
            'flex gap-4 items-center',
            isBoxed ? 'p-4 bg-white rounded-2xl border border-stone-100 shadow-sm max-w-md' : 'py-2',
            className
        )}>
            <div className="text-stone-400 shrink-0 flex items-center justify-center w-5 h-5">{icon}</div>
            <div className="flex-1 min-w-0">
                <Label className="mb-0.5 leading-none" size="sm">
                    {label}
                </Label>
                <div className="text-sm font-bold text-stone-700 truncate leading-normal">
                    {children}
                </div>
            </div>
        </div>
    );
};


export interface MetadataGridProps {
    children: React.ReactNode;
    className?: string;
}

export const MetadataGrid: React.FC<MetadataGridProps> = ({ children, className }) => (
    <div className={clsx("grid grid-cols-1 md:grid-cols-2 gap-4", className)}>
        {children}
    </div>
);
