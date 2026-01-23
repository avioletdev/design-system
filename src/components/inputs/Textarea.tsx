/**
 * Textarea Component
 */

import React from 'react';
import { clsx } from 'clsx';
import { Label } from './Label';


export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    required?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, error, className, required, ...props }, ref) => {
        return (
            <div className={clsx("relative max-w-xl", className)}>
                {label && (
                    <Label required={required}>
                        {label}
                    </Label>
                )}

                
                <textarea
                    ref={ref}
                    className={clsx(
                        'w-full px-3 py-2 border rounded-lg outline-none transition-all resize-none',
                        'focus:ring-2 focus:ring-offset-0',
                        error 
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                            : 'border-stone-300 focus:border-indigo-500 focus:ring-indigo-200',
                        className
                    )}
                    {...props}
                />
                
                {error && (
                    <div className="absolute left-0 top-full mt-1 text-xs text-red-600 font-medium">
                        {error}
                    </div>
                )}
            </div>
        );
    }
);

Textarea.displayName = 'Textarea';
