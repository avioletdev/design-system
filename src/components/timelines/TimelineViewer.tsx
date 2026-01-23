import React from 'react';
import { Timeline, type TimelineEvent } from './Timeline';
import { MetricBadge } from '../feedback/MetricBadge';
import { MapPin, Clock } from 'lucide-react';

export interface TimelineViewerProps {
    start: string | Date;
    end: string | Date;
    travelMode?: string;
    travelTime?: string | number;
    prepType?: string;
    prepTime?: string | number;
    showNowIndicator?: boolean;
    className?: string;
}

/**
 * TimelineViewer Component
 * 
 * High-level viewer for a single event with its prep and travel phases.
 * Automatically constructs the timeline points from raw time data.
 */
export const TimelineViewer: React.FC<TimelineViewerProps> = ({
    start,
    end,
    travelMode,
    travelTime,
    prepType,
    prepTime,
    showNowIndicator = true,
    className
}) => {
    const eventStart = new Date(start);
    const eventEnd = new Date(end);
    const travelMin = parseInt(travelTime?.toString() || '0');
    const prepMin = parseInt(prepTime?.toString() || '0');
    const totalPrepMin = travelMin + prepMin;
    const totalStart = new Date(eventStart.getTime() - totalPrepMin * 60000);
    
    const timelineEvents: TimelineEvent[] = [];
    
    // Add prep/travel phase if exists
    if (totalPrepMin > 0) {
        const badges: React.ReactNode[] = [];
        
        if (travelMin > 0) {
            badges.push(
                <MetricBadge 
                    key="travel"
                    icon={MapPin}
                    value={`${travelMin}m`}
                    title={travelMode}
                    variant="minimal"
                />
            );
        }
        
        if (prepMin > 0) {
            badges.push(
                <MetricBadge 
                    key="prep"
                    icon={Clock}
                    value={`${prepMin}m`}
                    title={prepType}
                    variant="warning"
                />
            );
        }
        
        timelineEvents.push({
            id: 'prep-phase',
            time: totalStart,
            label: 'Prep & Travel',
            type: 'prep',
            icon: <div className="flex -space-x-1">{badges}</div>,
            duration: totalPrepMin
        });
    }
    
    // Add event start
    timelineEvents.push({
        id: 'event-start',
        time: eventStart,
        label: 'Event Starts',
        type: 'start'
    });
    
    // Add event end
    timelineEvents.push({
        id: 'event-end',
        time: eventEnd,
        label: 'Event Ends',
        type: 'end'
    });
    
    return (
        <Timeline 
            events={timelineEvents} 
            showNowIndicator={showNowIndicator} 
            className={className}
        />
    );
};
