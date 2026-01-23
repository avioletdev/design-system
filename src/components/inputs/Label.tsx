/**
 * Label Component
 * 
 * A styled label for form inputs and metadata fields.
 */

import React from 'react';
import { clsx } from 'clsx';

import { twMerge } from 'tailwind-merge';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
    children: React.ReactNode;
    required?: boolean;
    size?: 'sm' | 'md';
}

export const Label: React.FC<LabelProps> = ({ 
    children, 
    required, 
    size = 'sm',
    className,
    ...props 
}) => (
    <label 
        className={twMerge(
            clsx(
                'block font-black uppercase tracking-widest text-stone-400 mb-1.5 leading-none',
                size === 'sm' ? 'text-[10px]' : 'text-xs',
                className
            )
        )}
        {...props}
    >
        {children}
        {required && <span className="text-red-500 ml-1">*</span>}
    </label>
);
