import React from 'react';
import { clsx } from 'clsx';

export interface PileFooterCardProps {
    className?: string;
}

/**
 * PileFooterCard Component
 * 
 * A terminal card for the stack view indicating the end of the sequence.
 */
export const PileFooterCard: React.FC<PileFooterCardProps> = ({ className }) => {
    return (
        <div className={clsx("h-full flex flex-col items-center justify-center text-center p-10 bg-white rounded-[inherit]", className)}>
            <div className="w-12 h-1 bg-stone-100 rounded-full mb-8" />
            <p className="text-[11px] font-black text-stone-300 uppercase tracking-[0.3em] italic">
                End of your day's story
            </p>
        </div>
    );
};
