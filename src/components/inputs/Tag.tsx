/**
 * Tag Component
 * 
 * A colored badge/tag for displaying labels with semantic styling.
 * Uses the semantic style system for consistent colors.
 */

import React from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { type SemanticStyle, semanticStyles } from '../../tokens/colors';
import { Button } from '../buttons';

export interface TagProps {
    children: React.ReactNode;
    /** Semantic color style */
    color?: SemanticStyle;
    /** Icon to display before the label */
    icon?: React.ReactNode;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
    /** Visual variant */
    variant?: 'solid' | 'outline' | 'minimal';
    /** Additional CSS classes */
    className?: string;
    /** Click handler (makes tag interactive) */
    onClick?: () => void;
    /** Delete handler (adds a close button) */
    onDelete?: () => void;
}

const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
};

const deleteIconSizes = {
    sm: 10,
    md: 12,
    lg: 14,
};

export const Tag: React.FC<TagProps> = ({
    children,
    color = 'stone',
    icon,
    size = 'md',
    variant = 'solid',
    className,
    onClick,
    onDelete,
}) => {
    const style = semanticStyles[color];
    
    const variantClasses = {
        solid: `${style.bg} ${style.text}`,
        outline: `bg-transparent border ${style.border.replace('border-', 'border-opacity-30 border-')} ${style.text}`,
        minimal: `bg-transparent ${style.text} opacity-80`,
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        onDelete?.();
    };

    return (
        <span
            onClick={onClick}
            className={clsx(
                'inline-flex items-center gap-1.5 rounded-full font-black uppercase tracking-widest transition-colors',
                variantClasses[variant],
                sizeStyles[size],
                onClick && 'cursor-pointer hover:opacity-80',
                onDelete && 'pr-1.5',
                className
            )}
        >
            {icon && <span className="shrink-0">{icon}</span>}
            {children}
            {onDelete && (
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleDelete}
                    className={clsx(
                        'p-0.5 rounded-full flex items-center justify-center',
                        variant === 'solid' ? 'hover:bg-white/20' : 'hover:bg-stone-100'
                    )}
                >
                    <X size={deleteIconSizes[size]} />
                </Button>
            )}
        </span>
    );
};
