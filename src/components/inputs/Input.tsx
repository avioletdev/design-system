/**
 * Input Component
 * 
 * A styled text input with label, validation, and error display.
 */

import React, { useState, useEffect } from 'react';
import { clsx } from 'clsx';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    label?: string;
    error?: string;
    leftIcon?: React.ReactNode;
    required?: boolean;
    validate?: (value: string) => string | undefined;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error: externalError, leftIcon, className, required, validate, onChange, ...props }, ref) => {
        const [internalError, setInternalError] = useState<string>();
        
        const error = externalError || internalError;
        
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
            <div className="relative">
                {label && (
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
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
                            'w-full px-3 py-2 border rounded-lg outline-none transition-all',
                            'focus:ring-2 focus:ring-offset-0',
                            error 
                                ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
                                : 'border-stone-300 focus:border-indigo-500 focus:ring-indigo-200',
                            leftIcon && 'pl-10',
                            className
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
