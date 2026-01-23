import React from 'react';
import clsx from 'clsx';
import { Label } from './Label';

export interface NumberInputProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    suffix?: string;
    min?: number;
    max?: number;
    icon?: React.ReactNode;
    hint?: string;
    className?: string;
    required?: boolean;
}

/**
 * NumberInput Component
 * 
 * A specialized numeric input with support for suffixes and hints.
 */
export const NumberInput: React.FC<NumberInputProps> = ({ 
    label, 
    value, 
    onChange, 
    suffix = 'min', 
    min = 0, 
    max = 480, 
    icon, 
    hint, 
    className,
    required
}) => (
    <div className={clsx("py-2", className)}>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-stone-700 h-6">
                {icon && <div className="flex items-center justify-center w-4 h-4 shrink-0">{icon}</div>}
                <Label className="mb-0 flex-1 leading-none">{label}</Label>
                {required && <span className="text-red-500 ml-0.5">*</span>}
            </div>
            <div className="flex items-center gap-2">
                <input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(Math.max(min, Math.min(max, parseInt(e.target.value) || 0)))}
                    className="w-16 bg-white border border-stone-200 rounded-lg px-2 py-1.5 text-sm font-mono text-right focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow"
                />
                <span className="text-stone-500 text-sm w-8">{suffix}</span>
            </div>
        </div>
        {hint && <p className="text-xs text-stone-400 mt-1 ml-7">{hint}</p>}
    </div>
);
