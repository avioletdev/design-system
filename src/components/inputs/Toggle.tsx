/**
 * Toggle Component
 * 
 * A switch toggle with optional icon mode.
 */

import React from 'react';
import { clsx } from 'clsx';

export interface ToggleProps {
    label?: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    iconMode?: {
        checkedIcon: React.ReactNode;
        uncheckedIcon: React.ReactNode;
    };
}

export const Toggle: React.FC<ToggleProps> = ({ 
    label, 
    checked, 
    onChange, 
    disabled,
    iconMode
}) => {
    if (iconMode) {
        // Icon toggle mode
        return (
            <button
                type="button"
                onClick={() => !disabled && onChange(!checked)}
                disabled={disabled}
                className={clsx(
                    "relative p-1 rounded-lg transition-all",
                    "flex items-center justify-center",
                    disabled && "opacity-50 cursor-not-allowed",
                    checked 
                        ? "bg-indigo-100 text-indigo-600" 
                        : "bg-stone-100 text-stone-400 hover:bg-stone-200 hover:text-stone-600"
                )}
            >
                {checked ? iconMode.checkedIcon : iconMode.uncheckedIcon}
            </button>
        );
    }

    // Standard toggle switch
    return (
        <label className={clsx(
            "flex items-center gap-3 group",
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
        )}>
            <div className="relative">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    disabled={disabled}
                    className="sr-only peer"
                />
                <div className={clsx(
                    "w-11 h-6 rounded-full transition-colors",
                    "peer-checked:bg-indigo-600 bg-stone-200",
                    disabled && "cursor-not-allowed"
                )}>
                    <div className={clsx(
                        "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform",
                        checked && "translate-x-5"
                    )} />
                </div>
            </div>
            {label && (
                <span className={clsx(
                    "text-sm font-medium text-stone-700",
                    !disabled && "group-hover:text-stone-900"
                )}>
                    {label}
                </span>
            )}
        </label>
    );
};
