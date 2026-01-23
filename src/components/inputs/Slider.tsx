/**
 * Slider Component
 * 
 * A customizable range input for numeric values.
 */

import React from 'react';
import { clsx } from 'clsx';

export interface SliderProps {
    label?: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    showValue?: boolean;
    unit?: string;
    formatValue?: (value: number) => string;
    disabled?: boolean;
}

export const Slider: React.FC<SliderProps> = ({
    label,
    value,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    showValue = true,
    unit = '',
    formatValue,
    disabled = false
}) => {
    const displayValue = formatValue ? formatValue(value) : `${value}${unit}`;
    
    return (
        <div className="w-full">
            {label && (
                <div className="flex justify-between items-center mb-2">
                    <label className={clsx(
                        "text-xs font-bold",
                        disabled ? "text-stone-400" : "text-stone-500"
                    )}>
                        {label}
                    </label>
                    {showValue && (
                        <span className={clsx(
                            "text-xs font-bold",
                            disabled ? "text-stone-400" : "text-indigo-600"
                        )}>
                            {displayValue}
                        </span>
                    )}
                </div>
            )}
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                disabled={disabled}
                className={clsx(
                    "w-full h-2 bg-stone-200 rounded-lg appearance-none transition-opacity",
                    disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
                    // Webkit (Chrome, Safari, Edge)
                    "[&::-webkit-slider-thumb]:appearance-none",
                    "[&::-webkit-slider-thumb]:w-4",
                    "[&::-webkit-slider-thumb]:h-4",
                    "[&::-webkit-slider-thumb]:rounded-full",
                    "[&::-webkit-slider-thumb]:bg-indigo-600",
                    "[&::-webkit-slider-thumb]:transition-colors",
                    !disabled && "[&::-webkit-slider-thumb]:cursor-pointer",
                    !disabled && "[&::-webkit-slider-thumb]:hover:bg-indigo-700",
                    // Firefox
                    "[&::-moz-range-thumb]:w-4",
                    "[&::-moz-range-thumb]:h-4",
                    "[&::-moz-range-thumb]:rounded-full",
                    "[&::-moz-range-thumb]:bg-indigo-600",
                    "[&::-moz-range-thumb]:border-0",
                    "[&::-moz-range-thumb]:transition-colors",
                    !disabled && "[&::-moz-range-thumb]:cursor-pointer",
                    !disabled && "[&::-moz-range-thumb]:hover:bg-indigo-700"
                )}
            />
        </div>
    );
};
