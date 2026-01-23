import React, { useMemo } from 'react';
import { Trash2, ListChecks } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../buttons';

export interface SessionRecord {
    id: string;
    start: Date | string;
    end?: Date | string;
    title?: string;
}

export interface SessionLogProps {
    sessions: SessionRecord[];
    onDeleteSession?: (id: string) => void;
    title?: string;
    emptyMessage?: string;
    footerMessage?: string;
    className?: string;
}

/**
 * SessionLog Component
 * 
 * Displays a history of work sessions (e.g. Focus History).
 * Supports active sessions (animated pulse) and past history.
 */
export const SessionLog: React.FC<SessionLogProps> = ({
    sessions,
    onDeleteSession,
    title = "Focus History",
    emptyMessage = "No tracked focus sessions yet.",
    footerMessage,
    className
}) => {
    const sortedSessions = useMemo(() => {
        return [...sessions].sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());
    }, [sessions]);

    const formatDateTime = (date: Date | string) => {
        const d = new Date(date);
        return {
            date: d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }),
            time: d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
        };
    };

    const getDuration = (start: Date | string, end?: Date | string) => {
        const endTime = end ? new Date(end).getTime() : new Date().getTime();
        return Math.round((endTime - new Date(start).getTime()) / 60000);
    };

    return (
        <div className={clsx('space-y-4', className)}>
            <div className='flex justify-between items-center'>
                <h3 className='text-[10px] font-black text-stone-400 uppercase tracking-widest flex items-center gap-2'>
                    <ListChecks size={14} className="text-stone-300" />
                    {title} <span className='bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded'>{sessions.length}</span>
                </h3>
            </div>

            {sessions.length === 0 ? (
                <div className='bg-stone-50/50 border border-dashed border-stone-200 p-8 rounded-2xl text-center'>
                    <p className='text-xs text-stone-400 font-medium italic'>{emptyMessage}</p>
                </div>
            ) : (
                <div className='bg-white border border-stone-100 shadow-sm rounded-2xl overflow-hidden'>
                    <table className='w-full text-xs text-left border-collapse'>
                        <thead className='bg-stone-50/50 text-stone-500 font-bold border-b border-stone-100'>
                            <tr>
                                <th className='px-4 py-3'>Date & Time</th>
                                <th className='px-4 py-3'>Duration</th>
                                <th className='px-4 py-3 text-right'></th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-stone-50'>
                            {sortedSessions.map((session) => {
                                const isCurrent = !session.end;
                                const duration = getDuration(session.start, session.end);
                                const { date, time } = formatDateTime(session.start);
                                const endDetails = session.end ? formatDateTime(session.end) : null;

                                return (
                                    <tr key={session.id} className='hover:bg-stone-50/30 transition-colors group'>
                                        <td className='px-4 py-3.5'>
                                            <div className='font-bold text-stone-700 uppercase tracking-tight text-[10px] mb-0.5'>
                                                {date}
                                            </div>
                                            <div className='text-stone-400 font-medium'>
                                                {time} 
                                                {endDetails && ` — ${endDetails.time}`}
                                            </div>
                                        </td>
                                        <td className='px-4 py-3.5'>
                                            {isCurrent ? (
                                                <span className='inline-flex items-center gap-1.5 text-indigo-600 font-black animate-pulse'>
                                                    <span className='w-1.5 h-1.5 bg-indigo-500 rounded-full'></span>
                                                    ACTIVE
                                                </span>
                                            ) : (
                                                <span className='font-black text-stone-800 bg-stone-100 px-2.5 py-1 rounded-lg text-[10px]'>
                                                    {duration} MINS
                                                </span>
                                            )}
                                        </td>
                                        <td className='px-4 py-3.5 text-right'>
                                        {onDeleteSession && !isCurrent && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => onDeleteSession(session.id)}
                                                    className='text-stone-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 p-1.5'
                                                >
                                                    <Trash2 size={14} />
                                                </Button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
            
            {footerMessage && (
                <p className='text-[10px] text-stone-400 font-medium leading-relaxed italic border-l-2 border-indigo-100 pl-3 mt-4'>
                    {footerMessage}
                </p>
            )}
        </div>
    );
};
