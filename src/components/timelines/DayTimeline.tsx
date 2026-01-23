import React, { useRef, useEffect } from 'react';
import { clsx } from 'clsx';
import { useTimelineZoom, type ZoomLevel } from '../../hooks/useTimelineZoom';
import { TimelineGrid } from './TimelineGrid';
import { TimelineEventsLayer, type TimelineLayoutEvent } from './TimelineEventsLayer';

export interface DayTimelineProps {
    /** The date context for the timeline */
    date: Date;
    /** Array of events with pre-calculated layout positions */
    events: TimelineLayoutEvent[];
    /** Pixel offset for the "now" indicator */
    nowOffset?: number;
    /** Hour at which the grid starts (0-23) */
    startHour?: number;
    /** Total hours to display */
    totalHours?: number;
    /** Initial hour to scroll to (0-23) */
    initialScrollHour?: number;
    /** Optional click handler for event blocks */
    onEventClick?: (id: string, e: React.MouseEvent) => void;
    /** Optional zoom level control */
    zoom?: ZoomLevel;
    /** Optional vertical scroll sync */
    onScroll?: (scrollTop: number) => void;
    className?: string;
}

/**
 * DayTimeline Component
 * 
 * A high-fidelity, scrollable working-hours grid for one day.
 * Combines TimelineGrid and TimelineEventsLayer with zoom and scroll logic.
 */
export const DayTimeline: React.FC<DayTimelineProps> = ({
    date,
    events,
    nowOffset,
    startHour = 6,
    totalHours = 18,
    initialScrollHour,
    onEventClick,
    zoom: forcedZoom,
    onScroll,
    className
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { zoom, setZoom, pixelsPerMinute, handleWheel, ZOOM_LEVELS } = useTimelineZoom(forcedZoom || 'normal');

    // Auto-scroll logic
    useEffect(() => {
        if (containerRef.current && initialScrollHour !== undefined) {
            const scrollMinutes = (initialScrollHour - startHour) * 60;
            const scrollPx = scrollMinutes * pixelsPerMinute;
            containerRef.current.scrollTop = scrollPx - 100; // Offset for breathing room
        } else if (containerRef.current && nowOffset !== undefined) {
             const scrollPx = (nowOffset - (startHour * 60 * pixelsPerMinute));
             containerRef.current.scrollTop = scrollPx - 150;
        }
    }, [initialScrollHour, startHour, pixelsPerMinute, nowOffset]);

    return (
        <div 
            className={clsx("h-full w-full flex flex-col bg-stone-50 overflow-hidden relative select-none", className)}
            onWheel={handleWheel}
        >
            {/* Zoom Controls Overlay */}
            <div className="absolute top-4 right-6 z-10 opacity-40 hover:opacity-100 transition-all duration-300 bg-white/90 backdrop-blur-md shadow-lg border border-stone-200 rounded-xl p-1 flex gap-1 h-10 items-center">
                {(Object.keys(ZOOM_LEVELS) as ZoomLevel[]).map(z => (
                    <button 
                        key={z} 
                        onClick={() => setZoom(z)}
                        className={clsx(
                            "px-3 h-full rounded-lg text-[10px] uppercase font-black transition-all flex items-center justify-center", 
                            zoom === z 
                                ? "bg-stone-900 text-white shadow-sm" 
                                : "text-stone-400 hover:bg-stone-50 hover:text-stone-700"
                        )}
                    >
                        {z}
                    </button>
                ))}
            </div>

            {/* Scrollable Timeline Area */}
            <div 
                ref={containerRef} 
                className="flex-1 overflow-y-auto relative no-scrollbar"
                onScroll={(e) => onScroll?.(e.currentTarget.scrollTop)}
            >
                <div 
                    className="min-h-full relative" 
                    style={{ height: totalHours * 60 * pixelsPerMinute }}
                >
                    <TimelineGrid 
                        date={date} 
                        zoom={zoom} 
                        pixelsPerMinute={pixelsPerMinute} 
                        nowOffset={nowOffset}
                        startHour={startHour}
                        totalHours={totalHours}
                    />

                    <TimelineEventsLayer 
                        events={events} 
                        startOffsetPx={startHour * 60 * pixelsPerMinute}
                        onClick={onEventClick}
                    />
                </div>
            </div>
        </div>
    );
};
