/**
 * Input Component
 * 
 * A styled text input with label, validation, and error display.
 * Supports multiple variants for different layout contexts.
 */

import React, { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { Label } from './Label';

export type InputVariant = 'default' | 'minimal';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    label?: string;
    error?: string;
    leftIcon?: React.ReactNode;
    required?: boolean;
    validate?: (value: string) => string | undefined;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    /** Visual variant - 'minimal' is for inline/timeline layouts */
    variant?: InputVariant;
    /** Custom className for the label */
    labelClassName?: string;
}

const variantStyles: Record<InputVariant, { input: string; wrapper: string }> = {
    default: {
        input: 'px-3 py-2 border rounded-lg border-stone-300 focus:border-indigo-500 focus:ring-indigo-200',
        wrapper: 'max-w-xl'
    },
    minimal: {
        input: 'text-xs md:text-sm font-bold text-stone-700 bg-stone-50 rounded p-1.5 md:p-2 focus:bg-white focus:ring-indigo-100',
        wrapper: ''
    }
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error: externalError, leftIcon, className, required, validate, onChange, variant = 'default', labelClassName, ...props }, ref) => {
        const [internalError, setInternalError] = useState<string>();
        
        const error = externalError || internalError;
        const styles = variantStyles[variant];
        
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value;
            
            if (required && !value) {
                setInternalError('This field is required');
            } else if (validate) {
                const validationError = validate(value);
                setInternalError(validationError);
            } else {
                setInternalError(undefined);
            }
            
            onChange?.(e);
        };
        
        useEffect(() => {
            if (externalError) setInternalError(undefined);
        }, [externalError]);

        return (
            <div className={clsx(
                "relative", 
                !className?.includes('max-w-') && styles.wrapper,
                className
            )}>
                {label && (
                    <Label required={required} className={labelClassName}>
                        {label}
                    </Label>
                )}

                
                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">
                            {leftIcon}
                        </div>
                    )}
                    
                    <input
                        ref={ref}
                        className={clsx(
                            'w-full outline-none transition-all',
                            'focus:ring-2 focus:ring-offset-0',
                            error 
                                ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                                : styles.input,
                            leftIcon && 'pl-10'
                        )}
                        onChange={handleChange}
                        {...props}
                    />
                    
                    {error && (
                        <div className="absolute left-0 top-full mt-1 text-xs text-red-600 font-medium">
                            {error}
                        </div>
                    )}
                </div>
            </div>
        );
    }
);

Input.displayName = 'Input';
