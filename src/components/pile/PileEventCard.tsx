import React from 'react';
import { CheckCircle2, MapPin } from 'lucide-react';
import { clsx } from 'clsx';

export interface PileEventCardProps {
    title: string;
    start: Date | string;
    isCompleted?: boolean;
    totalMinutes?: number;
    icon?: React.ReactNode;
    location?: string;
    className?: string;
}

/**
 * PileEventCard Component
 * 
 * Visualizes a scheduled event or appointment within a stack view.
 */
export const PileEventCard: React.FC<PileEventCardProps> = ({
    title,
    start,
    isCompleted,
    totalMinutes,
    icon,
    location,
    className
}) => {
    const startTime = new Date(start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className={clsx("px-4 py-4 md:px-8 md:py-6 h-full flex flex-col justify-between bg-white rounded-[inherit]", className)}>
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-stone-400 font-mono text-[10px] md:text-xs font-bold">
                    {startTime}
                </div>
                <div className="flex items-center gap-2">
                    {isCompleted && (
                        <div className="p-1 md:p-1.5 bg-emerald-50 text-emerald-600 rounded-full">
                            <CheckCircle2 className="w-3 h-3 md:w-3.5 md:h-3.5" />
                        </div>
                    )}
                    {totalMinutes !== undefined && totalMinutes > 0 && (
                        <div className="px-2 py-0.5 md:px-3 md:py-1 bg-stone-50 rounded-full border border-stone-100 text-[8px] md:text-[10px] font-black text-stone-400 uppercase tracking-widest">
                            {Math.round(totalMinutes)} min
                        </div>
                    )}
                </div>
            </div>
            
            <div className="flex items-start gap-3 md:gap-4">
                <div className="p-2 md:p-3 bg-stone-100 rounded-xl md:rounded-2xl text-stone-500 shrink-0">
                    {icon || <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />}
                </div>
                <div>
                     <h3 className="text-base md:text-xl font-black text-stone-800 leading-tight line-clamp-2">
                        {title}
                    </h3>
                    {location && (
                        <div className="flex items-center gap-1 mt-1 md:mt-2 text-stone-400 text-[10px] md:text-xs font-bold uppercase tracking-wide">
                            <MapPin className="w-2.5 h-2.5 md:w-3 md:h-3" /> {location}
                        </div>
                    )}
                </div>
            </div>

            <div className="w-full h-1 bg-gradient-to-r from-stone-100 to-transparent rounded-full" />
        </div>
    );
};
