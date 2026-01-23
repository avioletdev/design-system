import React, { memo } from 'react';
import { clsx } from 'clsx';

export interface TimelineLayoutEvent {
    id: string;
    /** Vertical offset from the top of the timeline area */
    top: number;
    /** Vertical height of the event block */
    height: number;
    /** Horizontal offset as percentage (0-100) */
    left: number;
    /** Horizontal width as percentage (0-100) */
    width: number;
    /** Content to render inside the event block */
    children: React.ReactNode;
}

export interface TimelineEventsLayerProps {
    events: TimelineLayoutEvent[];
    /** Pixel offset for the starting hour of the visible window */
    startOffsetPx?: number;
    onClick?: (id: string, e: React.MouseEvent) => void;
    className?: string;
}

/**
 * TimelineEventsLayer Component
 * 
 * A specialized absolute-positioning layer for rendering event blocks 
 * on a timeline grid. Optimized for collision-aware layouts.
 */
export const TimelineEventsLayer: React.FC<TimelineEventsLayerProps> = memo(({ 
    events, 
    startOffsetPx = 0, 
    onClick,
    className 
}) => {
    return (
        <div className={clsx("absolute top-0 left-16 right-0 bottom-0", className)}>
            {events.map((event) => {
                const effectiveTop = event.top - startOffsetPx;
                
                // Culling for performance (basic check)
                if (effectiveTop + event.height < -500 || effectiveTop > 4000) return null;

                return (
                    <div
                        key={event.id}
                        className="absolute hover:z-20 transition-all group overflow-hidden"
                        style={{ 
                            top: effectiveTop, 
                            height: event.height,
                            left: `${event.left}%`,
                            width: `${event.width}%`,
                            paddingRight: '4px'
                        }}
                        onClick={(e) => {
                            e.stopPropagation();
                            onClick?.(event.id, e);
                        }}
                    >
                        {event.children}
                    </div>
                );
            })}
        </div>
    );
});
