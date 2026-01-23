/**
 * Tag Component
 * 
 * A colored badge/tag for displaying labels with semantic styling.
 * Uses the semantic style system for consistent colors.
 */

import React from 'react';
import { clsx } from 'clsx';
import { type SemanticStyle, semanticStyles } from '../../tokens/colors';

export interface TagProps {
    children: React.ReactNode;
    /** Semantic color style */
    color?: SemanticStyle;
    /** Icon to display before the label */
    icon?: React.ReactNode;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
    /** Additional CSS classes */
    className?: string;
    /** Click handler (makes tag interactive) */
    onClick?: () => void;
}

const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
};

export const Tag: React.FC<TagProps> = ({
    children,
    color = 'stone',
    icon,
    size = 'md',
    className,
    onClick,
}) => {
    const style = semanticStyles[color];
    
    return (
        <span
            onClick={onClick}
            className={clsx(
                'inline-flex items-center gap-1.5 rounded-full font-medium transition-colors',
                style.bg,
                style.text,
                sizeStyles[size],
                onClick && 'cursor-pointer hover:opacity-80',
                className
            )}
        >
            {icon && <span className="shrink-0">{icon}</span>}
            {children}
        </span>
    );
};
