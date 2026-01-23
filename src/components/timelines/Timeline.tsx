import React from 'react';
import { clsx } from 'clsx';
import { Clock } from 'lucide-react';

export interface TimelineEvent {
    id: string | number;
    time: Date | string;
    label: string;
    icon?: React.ReactNode;
    type?: 'start' | 'end' | 'prep' | 'generic';
    duration?: number; // in minutes
    className?: string;
}

export interface TimelineProps {
    events: TimelineEvent[];
    showNowIndicator?: boolean;
    onEventClick?: (event: TimelineEvent) => void;
    className?: string;
}

/**
 * Timeline Component
 * 
 * A clean, vertical timeline for displaying a sequence of events.
 * Supports specialized 'start', 'end', and 'prep' event types with premium styling.
 */
export const Timeline: React.FC<TimelineProps> = ({ 
    events, 
    showNowIndicator = false,
    onEventClick,
    className 
}) => {
    const now = new Date();
    
    // Sort events by time
    const sortedEvents = [...events].sort((a, b) => 
        new Date(a.time).getTime() - new Date(b.time).getTime()
    );

    const formatTime = (date: Date | string) => {
        return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className={clsx("relative pl-8 space-y-8", className)}>
            {/* Main Line */}
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-stone-100" />

            {sortedEvents.map((event, index) => {
                const isStart = event.type === 'start';
                const isEnd = event.type === 'end';
                const isPrep = event.type === 'prep';
                
                const eventDate = new Date(event.time);
                const isPast = eventDate < now;
                const isNext = !isPast && (index === 0 || new Date(sortedEvents[index - 1].time) < now);

                return (
                    <div 
                        key={event.id || index} 
                        className={clsx(
                            "relative", 
                            onEventClick && "cursor-pointer hover:opacity-80 transition-opacity",
                            event.className
                        )}
                        onClick={() => onEventClick?.(event)}
                    >
                        {/* Now Indicator Line */}
                        {showNowIndicator && isNext && (
                            <div className="absolute -left-[32px] -top-4 w-full flex items-center z-20 pointer-events-none">
                                <div className="w-2 h-2 rounded-full bg-red-500 shadow-sm animate-pulse"></div>
                                <div className="h-[2px] flex-1 bg-red-500/30 ml-1"></div>
                            </div>
                        )}

                        {/* Dot/Icon */}
                        <div className={clsx(
                            "absolute -left-[29px] top-1 w-6 h-6 rounded-full flex items-center justify-center border-2 z-10 transition-colors",
                            isStart ? "bg-indigo-500 border-indigo-200 text-white" :
                            isEnd ? "bg-stone-800 border-stone-200 text-white" :
                            isPrep ? "bg-amber-50 border-amber-200 text-amber-600" :
                            "bg-white border-stone-200 text-stone-400",
                            isPast && !isEnd && "opacity-50 grayscale-[0.5]"
                        )}>
                            {event.icon || <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                        </div>

                        <div className={clsx("flex flex-col gap-1 transition-opacity", isPast && "opacity-60")}>
                            <div className="flex items-center justify-between">
                                <span className={clsx(
                                    "text-xs font-black uppercase tracking-widest leading-none",
                                    isStart ? "text-indigo-600" :
                                    isEnd ? "text-stone-800" :
                                    "text-stone-400"
                                )}>
                                    {event.label}
                                </span>
                                <span className="text-[10px] font-mono font-bold text-stone-400 bg-stone-50 px-1.5 py-0.5 rounded leading-none">
                                    {formatTime(event.time)}
                                </span>
                            </div>
                            
                            {event.duration && (
                                <div className="flex items-center gap-1.5 text-stone-500 text-[10px] font-medium leading-none">
                                    <Clock size={10} />
                                    <span>{event.duration}m duration</span>
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
