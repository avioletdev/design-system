/**
 * BaseCard Component
 * 
 * A generic card shell with rounded corners and shadow.
 */

import React from 'react';
import { clsx } from 'clsx';

export interface BaseCardProps {
    children: React.ReactNode;
    className?: string;
    active?: boolean;
    onClick?: () => void;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingStyles = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
};

export const BaseCard: React.FC<BaseCardProps> = ({
    children,
    className,
    active,
    onClick,
    padding = 'md',
}) => (
    <div
        className={clsx(
            'bg-white rounded-2xl border shadow-lg transition-shadow',
            active ? 'border-indigo-500 ring-4 ring-indigo-500/10' : 'border-stone-100',
            onClick && 'cursor-pointer hover:shadow-xl',
            paddingStyles[padding],
            className
        )}
        onClick={onClick}
    >
        {children}
    </div>
);
