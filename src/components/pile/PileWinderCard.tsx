import React from 'react';
import { clsx } from 'clsx';
import { Activity, MapPin, CheckCircle2, Clock, Coffee, Car, Shirt } from 'lucide-react';
import { MetricBadge } from '../feedback/MetricBadge';

export interface PileWinderProps {
    type: 'travel' | 'prep' | 'transition' | 'maintenance';
    title?: string;
    isCompleted?: boolean;
    travel?: { mode: string; duration: number };
    prep?: { type: string; duration: number };
    /** Session pills for maintenance mode - app renders these with tooltips/styles */
    sessions?: React.ReactNode;
    className?: string;
}

const TRAVEL_ICONS: Record<string, any> = {
    drive: Car,
    driving: Car,
    car: Car,
    walk: MapPin,
    walking: MapPin,
};

const PREP_ICONS: Record<string, any> = {
    pack: Shirt,
    packing: Shirt,
    coffee: Coffee,
    focus: Clock,
};

/**
 * PileWinderCard Component
 * 
 * Visualizes transitions, maintenance, or prep time between activities.
 * For maintenance mode with sessions, pass pre-rendered session pills.
 */
export const PileWinderCard: React.FC<PileWinderProps> = ({
    type,
    title,
    isCompleted,
    travel,
    prep,
    sessions,
    className
}) => {
    const isTransition = type === 'transition';
    const isCombinedWinder = isTransition || (type === 'maintenance' && sessions);

    const TravelIcon = (travel?.mode && TRAVEL_ICONS[travel.mode.toLowerCase()]) || MapPin;
    const PrepIcon = (prep?.type && PREP_ICONS[prep.type.toLowerCase()]) || Clock;

    return (
        <div className={clsx(
            "px-3 md:px-6 flex items-center justify-between opacity-80 hover:opacity-100 transition-opacity h-full rounded-[inherit]",
            type === 'travel' && "bg-[repeating-linear-gradient(45deg,white,white_10px,#f5f5f4_10px,#f5f5f4_20px)] border-stone-200",
            type === 'prep' && "bg-amber-50 border-amber-200",
            type === 'transition' && "bg-gradient-to-r from-stone-50 to-amber-50/50 border-stone-200",
            type === 'maintenance' && "bg-gradient-to-r from-emerald-50/40 to-teal-50/40 border-emerald-100",
            className
        )}>
            {/* Combined Transition Layout & Merged Maintenance */}
            {isCombinedWinder ? (
                <div className="flex items-center gap-2 md:gap-3 w-full h-full">
                    <div className="p-1.5 md:p-2 bg-white rounded-lg shadow-sm border border-stone-100 shrink-0 self-center">
                        {isTransition ? (
                            <Activity className="w-3.5 h-3.5 md:w-4 md:h-4 text-stone-400" />
                        ) : (
                            <Coffee className="w-3.5 h-3.5 md:w-4 md:h-4 text-stone-400" />
                        )}
                    </div>
                    
                    <div className="flex-1 flex flex-wrap items-center gap-1.5 md:gap-2 content-center h-full overflow-hidden">
                        {isTransition ? (
                            <>
                                {travel && (
                                    <MetricBadge 
                                        icon={TravelIcon}
                                        value={`${travel.duration}m`}
                                        title={travel.mode}
                                        variant="default"
                                        iconSize={12}
                                        className="h-5 md:h-6"
                                    />
                                )}
                                {prep && (
                                    <MetricBadge 
                                        icon={PrepIcon}
                                        value={`${prep.duration}m`}
                                        title={prep.type}
                                        variant="warning"
                                        iconSize={12}
                                        className="h-5 md:h-6"
                                    />
                                )}
                            </>
                        ) : (
                            /* Maintenance Pills - rendered by app with tooltips */
                            sessions
                        )}
                    </div>
                </div>
            ) : (
                <div className="flex items-center gap-2 md:gap-3">
                    {type === 'travel' ? (
                        <div className="p-1.5 md:p-2 bg-stone-100 rounded-lg text-stone-500">
                            <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4" /> 
                        </div>
                    ) : (
                        <div className="p-1.5 md:p-2 bg-amber-100 rounded-lg text-amber-500">
                            <Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        </div>
                    )}
                    <span className="font-bold text-xs md:text-sm text-stone-600 uppercase tracking-wide">{title || type}</span>
                </div>
            )}
            
            {/* Dots or Check */}
            <div className="flex gap-1 shrink-0 ml-1.5 md:ml-2">
                {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-500" /> : (
                    <>
                        <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-stone-300" />
                        <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-stone-300" />
                        <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-stone-300" />
                    </>
                )}
            </div>
        </div>
    );
};
