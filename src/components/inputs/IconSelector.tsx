import React from 'react';
import { clsx } from 'clsx';

export interface IconOption {
    id: string;
    icon: React.ComponentType<{ size: number }>;
    label: string;
}

export interface IconSelectorProps {
    options: IconOption[];
    value: string | undefined;
    onChange: (value: string | undefined) => void;
    activeColor?: 'indigo' | 'amber' | 'emerald' | 'blue';
    disabled?: boolean;
    allowDeselect?: boolean;
    className?: string;
}

/**
 * IconSelector Component
 * 
 * Multi-icon selector with hover tooltips.
 * Used for travel modes, buffer types, and other icon-based options.
 */
export const IconSelector: React.FC<IconSelectorProps> = ({
    options,
    value,
    onChange,
    activeColor = 'indigo',
    disabled = false,
    allowDeselect = true,
    className
}) => {
    const colorClasses = {
        indigo: 'bg-white shadow-sm text-indigo-600',
        amber: 'bg-white shadow-sm text-amber-600',
        emerald: 'bg-white shadow-sm text-emerald-600',
        blue: 'bg-white shadow-sm text-blue-600'
    };

    const handleClick = (optionId: string) => {
        if (disabled) return;
        
        const isActive = value === optionId;
        if (isActive && allowDeselect) {
            onChange(undefined);
        } else {
            onChange(optionId);
        }
    };

    return (
        <div className={clsx("flex flex-1 justify-between bg-stone-50 rounded-lg p-1 gap-1", className)}>
            {options.map((option) => {
                const Icon = option.icon;
                const isActive = value === option.id;
                
                return (
                    <button
                        key={option.id}
                        type="button"
                        onClick={() => handleClick(option.id)}
                        disabled={disabled}
                        className={clsx(
                            "p-1.5 rounded-md transition-all flex-1 flex justify-center relative group/tooltip",
                            disabled && "opacity-50 cursor-not-allowed",
                            isActive 
                                ? colorClasses[activeColor]
                                : "text-stone-300 hover:text-stone-500"
                        )}
                        title={option.label}
                    >
                        <Icon size={14} />
                        
                        {/* Tooltip */}
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-stone-800 text-white text-[10px] rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-sm font-bold">
                            {option.label}
                            {/* Triangle */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-stone-800"></div>
                        </div>
                    </button>
                );
            })}
        </div>
    );
};
