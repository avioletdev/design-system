/**
 * Select Component
 * 
 * A styled select dropdown with label and validation.
 */

import React, { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
    value: string | number;
    label: string;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
    label?: string;
    error?: string;
    options?: SelectOption[];
    required?: boolean;
    validate?: (value: string) => string | undefined;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, error: externalError, options, children, className, required, validate, onChange, ...props }, ref) => {
        const [internalError, setInternalError] = useState<string>();
        const error = externalError || internalError;
        
        const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
            const value = e.target.value;
            
            if (required && !value) {
                setInternalError('This field is required');
            } else if (validate) {
                setInternalError(validate(value));
            } else {
                setInternalError(undefined);
            }
            
            onChange?.(e);
        };
        
        useEffect(() => {
            if (externalError) setInternalError(undefined);
        }, [externalError]);

        return (
            <div className={clsx("relative max-w-xl", className)}>
                {label && (
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                
                <div className="relative">
                    <select
                        ref={ref}
                        className={clsx(
                            'w-full px-3 py-2 pr-10 border rounded-lg outline-none transition-all appearance-none',
                            'focus:ring-2 focus:ring-offset-0',
                            error
                                ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                                : 'border-stone-300 focus:border-indigo-500 focus:ring-indigo-200',
                            className
                        )}
                        onChange={handleChange}
                        {...props}
                    >
                        {options 
                            ? options.map(opt => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                              ))
                            : children
                        }
                    </select>
                    
                    <ChevronDown 
                        size={16} 
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" 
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

Select.displayName = 'Select';
