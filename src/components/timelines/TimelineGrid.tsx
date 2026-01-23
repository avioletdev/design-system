import React, { useMemo } from 'react';
import { format, addMinutes, startOfDay } from 'date-fns';
import { clsx } from 'clsx';
import { type ZoomLevel } from '../../hooks/useTimelineZoom';

export interface TimelineGridProps {
    /** The date context for the grid */
    date: Date;
    /** Current zoom level name */
    zoom: ZoomLevel;
    /** Calculated pixels per minute */
    pixelsPerMinute: number;
    /** Offset in pixels for the "now" indicator */
    nowOffset?: number;
    /** Hour at which the grid starts (0-23) */
    startHour?: number;
    /** Total hours to display */
    totalHours?: number;
    className?: string;
}

/**
 * TimelineGrid Component
 * 
 * Renders a vertical time grid with hour/minute markers and a "now" indicator.
 */
export const TimelineGrid: React.FC<TimelineGridProps> = ({ 
    date, 
    zoom, 
    pixelsPerMinute, 
    nowOffset, 
    startHour = 0,
    totalHours = 24,
    className
}) => {
    const dayStart = useMemo(() => startOfDay(date), [date]);

    const markers = useMemo(() => {
        const ms = [];
        const startMinutes = startHour * 60;
        const endMinutes = (startHour + totalHours) * 60;
        
        // Define step based on zoom
        let step = 60;
        if (zoom === 'large') step = 30;
        if (zoom === 'detail') step = 15;
        if (zoom === 'second') step = 5;

        for (let i = startMinutes; i < endMinutes; i += step) {
            ms.push({
                minutes: i,
                label: format(addMinutes(dayStart, i), 'h:mm a'),
                isHour: i % 60 === 0,
                top: (i - startMinutes) * pixelsPerMinute
            });
        }
        return ms;
    }, [dayStart, zoom, startHour, totalHours, pixelsPerMinute]);

    return (
        <div className={clsx("absolute inset-0 pointer-events-none", className)}>
            {/* Time Passed Shading */}
            {nowOffset !== undefined && (
                <div 
                    className="absolute left-16 right-0 top-0 bg-stone-100/30 z-0"
                    style={{ 
                        height: Math.max(0, nowOffset - (startHour * 60 * pixelsPerMinute))
                    }}
                />
            )}

            {/* Grid Lines & Markers */}
            {markers.map(m => (
                <div 
                    key={m.minutes} 
                    className="absolute w-full flex items-center group"
                    style={{ top: m.top }}
                >
                    <div className={clsx(
                        "w-16 text-right pr-3 text-[10px] uppercase font-bold tabular-nums text-stone-300 select-none",
                        m.isHour ? "text-stone-500" : "opacity-50"
                    )}>
                        {m.label}
                    </div>
                    <div className={clsx(
                        "flex-1 border-t",
                        m.isHour ? "border-stone-200" : "border-stone-100 border-dashed"
                    )} />
                </div>
            ))}

            {/* Current Time Line */}
            {nowOffset !== undefined && nowOffset >= (startHour * 60 * pixelsPerMinute) && (
                <div 
                    className="absolute left-16 right-0 border-t-2 border-red-400 z-30 flex items-center"
                    style={{ top: nowOffset - (startHour * 60 * pixelsPerMinute) }}
                >
                    <div className="absolute -left-1.5 w-3 h-3 bg-red-400 rounded-full shadow-sm" />
                </div>
            )}
        </div>
    );
};
