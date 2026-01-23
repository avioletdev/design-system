import React from 'react';
import { clsx } from 'clsx';

export interface ScheduleEvent {
    id: string;
    label: string;
    time: string;
    icon?: React.ReactNode;
    variant?: 'default' | 'highlight' | 'warning';
}

export interface SchedulePreviewProps {
    events: ScheduleEvent[];
    title?: string;
    subtitle?: string;
    className?: string;
}

/**
 * SchedulePreview Component
 * 
 * Renders a vertical preview of a candidate schedule.
 * Used in planning wizards to show the result of a scheduling algorithm.
 */
export const SchedulePreview: React.FC<SchedulePreviewProps> = ({
    events,
    title = "Schedule Preview",
    subtitle = "Review your planned timings for today",
    className
}) => {
    return (
        <div className={clsx("space-y-6", className)}>
            {(title || subtitle) && (
                <div className="text-center">
                    {title && <h3 className="text-xl font-bold text-stone-800">{title}</h3>}
                    {subtitle && <p className="text-stone-500 mt-1">{subtitle}</p>}
                </div>
            )}

            <div className="bg-stone-50 rounded-2xl p-8 space-y-6 border border-stone-100">
                <div className="space-y-4">
                    {events.map((evt, i) => (
                        <div key={evt.id} className="flex items-center gap-6 relative group">
                            {/* Vertical Line Connector */}
                            {i < events.length - 1 && (
                                <div className="absolute left-[79px] top-6 w-0.5 h-10 bg-indigo-100 group-hover:bg-indigo-200 transition-colors" />
                            )}

                            {/* Time Label */}
                            <div className="w-16 text-right font-mono text-sm font-bold text-stone-400 tabular-nums">
                                {evt.time}
                            </div>

                            {/* Node */}
                            <div className={clsx(
                                "relative z-10 w-3 h-3 rounded-full ring-4 transition-all",
                                evt.variant === 'warning' ? "bg-amber-400 ring-amber-50" : "bg-indigo-400 ring-indigo-50"
                            )} />

                            {/* Event Card */}
                            <div className={clsx(
                                "flex items-center gap-3 font-medium text-stone-700 bg-white px-4 py-2 rounded-xl border transition-all shadow-sm",
                                evt.variant === 'warning' ? "border-amber-100 text-amber-900" : "border-stone-100 hover:border-indigo-100"
                            )}>
                                {evt.icon && <span className="text-stone-400">{evt.icon}</span>}
                                {evt.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
