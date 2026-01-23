import React, { useMemo } from 'react';
import { Timeline, type TimelineEvent } from './Timeline';
import { Layers, Clock } from 'lucide-react';

export interface GroupedEvent {
    id: string | number;
    title: string;
    start: Date | string;
    end: Date | string;
    driver: string;
    travelTimeMinutes?: number;
    travelMode?: string;
    prepTimeMinutes?: number;
    prepType?: string;
    icon?: React.ReactNode;
}

export interface GroupedTimelineViewerProps {
    events: GroupedEvent[];
    onEventClick?: (event: GroupedEvent) => void;
    showNowIndicator?: boolean;
    className?: string;
}

/**
 * GroupedTimelineViewer Component
 * 
 * Renders a timeline for multiple events, merging adjacent tasks for clarity.
 * Replicates functionality from the app's modal "group" view.
 */
export const GroupedTimelineViewer: React.FC<GroupedTimelineViewerProps> = ({
    events,
    onEventClick,
    showNowIndicator = true,
    className
}) => {
    // Merge adjacent same-task events
    const timelineEvents = useMemo(() => {
        if (!events.length) return [];
        
        const points: TimelineEvent[] = [];
        const sorted = [...events].sort((a, b) => 
            new Date(a.start).getTime() - new Date(b.start).getTime()
        );

        sorted.forEach((evt) => {
            const start = new Date(evt.start);
            const end = new Date(evt.end);

            // 1. Travel/Prep Phase
            const travelMin = evt.travelTimeMinutes || 0;
            const prepMin = evt.prepTimeMinutes || 0;
            
            if (travelMin > 0 || prepMin > 0) {
                points.push({
                    id: `prep-${evt.id}`,
                    time: new Date(start.getTime() - (travelMin + prepMin) * 60000),
                    label: `Prep & Travel`,
                    type: 'prep',
                    duration: travelMin + prepMin,
                    icon: <Clock size={12} />
                });
            }

            // 2. Main Event
            points.push({
                id: evt.id,
                time: start,
                label: evt.title,
                type: 'start',
                icon: evt.icon,
                duration: Math.round((end.getTime() - start.getTime()) / 60000)
            });
        });

        return points;
    }, [events]);

    return (
        <div className={className}>
            <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-stone-400 mb-6 px-1">
                <div className="flex items-center gap-1.5">
                   <Layers size={14} />
                   <span>{events.length} activities</span>
                </div>
            </div>

            <Timeline 
                events={timelineEvents} 
                showNowIndicator={showNowIndicator}
                onEventClick={(point) => {
                    const original = events.find(e => e.id === point.id);
                    if (original) onEventClick?.(original);
                }}
            />
        </div>
    );
};
