import React, { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';

export interface ResponsiveSliderProps {
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: (val: number) => void;
    label?: string;
    formatValue?: (val: number) => string;
    suffix?: string; // 'm' for minutes, '%' for percent
    className?: string;
}

/**
 * ResponsiveSlider Component
 * 
 * A slider that adapts its interface for mobile (with text input) and desktop.
 */
export const ResponsiveSlider: React.FC<ResponsiveSliderProps> = ({
    value,
    min,
    max,
    step,
    onChange,
    label,
    formatValue = (v) => v.toString(),
    suffix = '',
    className
}) => {
    // Is this a percentage slider? (values 0-1 displayed as 0-100%)
    const isPercent = suffix === '%';

    // Calculate what to show in the text input
    const getDisplayValue = (): string => {
        if (isPercent) {
            return Math.round(value * 100).toString();
        }
        return Math.round(value).toString();
    };

    const [inputText, setInputText] = useState(getDisplayValue());
    const inputRef = useRef<HTMLInputElement>(null);

    // Keep input in sync with slider value
    useEffect(() => {
        setInputText(getDisplayValue());
    }, [value]);

    // Handle text input changes (just update local state, don't apply yet)
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Only allow numbers
        const filtered = e.target.value.replace(/\D/g, '');
        setInputText(filtered);
    };

    // Apply the input value when user finishes editing
    const applyInputValue = () => {
        const num = parseInt(inputText, 10);
        
        if (isNaN(num) || inputText === '') {
            // Invalid input - reset to current value
            setInputText(getDisplayValue());
            return;
        }

        let finalValue: number;
        if (isPercent) {
            // Input is 0-100, convert to 0-1
            const clamped = Math.min(100, Math.max(0, num));
            finalValue = clamped / 100;
            // Clamp to actual min/max
            finalValue = Math.min(max, Math.max(min, finalValue));
        } else {
            // Input is the actual value
            finalValue = Math.min(max, Math.max(min, num));
        }

        // Round to step
        const stepped = Math.round(finalValue / step) * step;
        const result = Number(stepped.toFixed(2));
        
        onChange(result);
        setInputText(isPercent ? Math.round(result * 100).toString() : Math.round(result).toString());
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            applyInputValue();
            inputRef.current?.blur();
        }
    };

    return (
        <div className={clsx("w-full", className)}>
            {/* Desktop: Standard Range Slider */}
            <div className="hidden md:flex items-center gap-3">
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(parseFloat(e.target.value))}
                    className="flex-1 h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                    aria-label={label}
                />
                <span className="text-xs font-mono font-medium text-stone-500 w-12 text-right">
                    {formatValue(value)}
                </span>
            </div>

            {/* Mobile: Slider with Text Input */}
            <div className="flex md:hidden items-center gap-3 bg-stone-50 rounded-xl p-1.5 border border-stone-200">
                <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(parseFloat(e.target.value))}
                    className="flex-1 h-3 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    aria-label={label}
                />
                <div className="flex items-center gap-1">
                    <input
                        ref={inputRef}
                        type="text"
                        inputMode="numeric"
                        value={inputText}
                        onChange={handleInputChange}
                        onBlur={applyInputValue}
                        onKeyDown={handleKeyDown}
                        className="w-10 text-center text-xs font-bold text-stone-700 bg-white border border-stone-200 rounded-lg py-1 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50"
                        aria-label={`${label} value`}
                    />
                    {suffix && (
                        <span className="text-[10px] font-medium text-stone-400">{suffix}</span>
                    )}
                </div>
            </div>
        </div>
    );
};
