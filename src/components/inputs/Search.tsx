import React from 'react';
import clsx from 'clsx';

export interface SearchProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    onFocus?: () => void;
    leftIcon?: React.ReactNode;
}

/**
 * Search Component
 * 
 * A specialized input for search queries with icon support.
 */
export const Search: React.FC<SearchProps> = ({
    value,
    onChange,
    placeholder = "Search...",
    className,
    onFocus,
    leftIcon
}) => {
    return (
        <div className={clsx("relative w-full max-w-xl", className)}>
            <div className="relative">
                {leftIcon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">
                        {leftIcon}
                    </div>
                )}
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={onFocus}
                    placeholder={placeholder}
                    className={clsx(
                        "w-full py-2 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-all",
                        leftIcon ? "pl-10" : "pl-4",
                        "pr-4"
                    )}
                />
            </div>
        </div>
    );
};
