import React from 'react';
import clsx from 'clsx';
import { Label } from './Label';

export interface TimeInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    icon?: React.ReactNode;
    className?: string;
    required?: boolean;
}

/**
 * TimeInput Component
 * 
 * A specialized input for selecting time.
 */
export const TimeInput: React.FC<TimeInputProps> = ({ 
    label, 
    value, 
    onChange, 
    icon, 
    className,
    required
}) => (
    <div className={clsx("flex items-center justify-between py-2", className)}>
        <div className="flex items-center gap-2 text-stone-700 h-6">
            {icon && <div className="flex items-center justify-center w-4 h-4 shrink-0">{icon}</div>}
            <Label className="mb-0 flex-1 leading-none">{label}</Label>
            {required && <span className="text-red-500 ml-0.5">*</span>}
        </div>
        <input
            type="time"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="bg-white border border-stone-200 rounded-lg px-3 py-1.5 text-sm font-mono focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow"
        />
    </div>
);
