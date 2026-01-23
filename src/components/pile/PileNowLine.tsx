import React from 'react';
import { clsx } from 'clsx';

export interface PileNowLineProps {
    className?: string;
}

/**
 * PileNowLine Component
 * 
 * A visual indicator for the current time within a stack/pile view.
 */
export const PileNowLine: React.FC<PileNowLineProps> = ({ className }) => {
    return (
        <div className={clsx("w-full flex items-center relative h-full", className)}>
            <div className="absolute left-[-10px] w-2 h-2 rounded-full bg-red-500 shadow-sm" />
            <div className="h-[2px] w-full bg-red-500/50" />
            
            <div className="absolute right-0 bg-red-50 text-red-500 text-[10px] font-black px-2 py-0.5 rounded-full border border-red-100">
                NOW
            </div>
        </div>
    );
};
