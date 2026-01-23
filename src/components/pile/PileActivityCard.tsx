import React from 'react';
import { clsx } from 'clsx';
import { Folder, RotateCcw, CheckCircle2, Clock } from 'lucide-react';

export interface PileActivityCardProps {
    type: 'activity' | 'project';
    title: string;
    start: Date | string;
    totalMinutes: number;
    isActive?: boolean;
    projectColor?: string;
    refType?: string;
    sessionsCount?: number;
    className?: string;
    icon?: React.ReactNode;
    secondaryIcons?: React.ReactNode[];
}

/**
 * PileActivityCard Component
 * 
 * The primary card for activities and projects in a stack view.
 */
export const PileActivityCard: React.FC<PileActivityCardProps> = ({
    type,
    title,
    start,
    totalMinutes,
    isActive,
    projectColor,
    refType,
    sessionsCount,
    className,
    icon,
    secondaryIcons
}) => {
    const isProject = type === 'project';
    const startTime = new Date(start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className={clsx("p-4 md:p-6 lg:p-8 h-full flex flex-col bg-white rounded-[inherit]", className)}>
            <div className="flex justify-between items-start mb-3 md:mb-5 shrink-0">
                <div 
                    className={clsx(
                        "p-2 md:p-3 lg:p-4 rounded-xl md:rounded-[1.25rem] text-white shadow-xl transition-all hover:scale-105", 
                        !isProject && "bg-stone-800"
                    )}
                    style={isProject ? { backgroundColor: projectColor || '#1c1917' } : undefined}
                >
                    {icon || (isProject ? <Folder className="w-5 h-5 md:w-8 md:h-8" /> : <Clock className="w-5 h-5 md:w-8 md:h-8" />)}
                </div>
                
                {isActive ? (
                    <span className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50/10 px-3 py-1.5 md:px-4 md:py-2 rounded-full animate-pulse border border-indigo-100/50 backdrop-blur-sm">
                        <RotateCcw className="w-2.5 h-2.5 md:w-3 md:h-3 animate-spin" /> Active Now
                    </span>
                ) : (
                    <span className="flex items-center gap-1.5 md:gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50/10 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-emerald-100/50 backdrop-blur-sm">
                        <CheckCircle2 className="w-2.5 h-2.5 md:w-3 md:h-3" /> Logged
                    </span>
                )}
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col gap-2 md:gap-3">
                <h3 className="text-lg md:text-xl lg:text-2xl font-black text-stone-900 line-clamp-2 leading-tight tracking-tight shrink-0">
                    {title}
                </h3>
                
                <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[9px] md:text-[10px] font-black text-stone-400 uppercase tracking-widest whitespace-nowrap">
                        {isProject ? 'Project' : (refType || 'task')}
                    </span>
                    {sessionsCount && sessionsCount > 1 && (
                        <>
                            <span className="w-1 h-1 bg-stone-200 rounded-full"></span>
                            <span className="text-[9px] md:text-[10px] font-black text-stone-400 uppercase tracking-widest whitespace-nowrap">
                                {sessionsCount} sessions
                            </span>
                        </>
                    )}
                </div>
                
                {secondaryIcons && secondaryIcons.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 md:gap-2 pt-1">
                        {secondaryIcons.map((iconNode, i) => (
                            <span key={i} className="flex items-center gap-1.5 px-2 py-0.5 md:px-3 md:py-1 bg-stone-50 rounded-full border border-stone-100 text-[8px] md:text-[9px] font-black text-stone-500 uppercase tracking-wider whitespace-nowrap shadow-sm">
                                {iconNode}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex justify-between items-end pt-3 md:pt-4 border-t border-stone-100 mt-3 md:mt-4 shrink-0 overflow-hidden">
                <div className="flex flex-col min-w-0">
                    <span className="text-[8px] md:text-[9px] font-black text-stone-300 uppercase tracking-widest italic whitespace-nowrap truncate">
                        {isProject ? 'First session started' : 'Focus started at'}
                    </span>
                    <span className="text-xs md:text-sm font-bold text-stone-500 font-mono">
                        {startTime}
                    </span>
                </div>
                <div className="flex items-center gap-2 md:gap-3 px-3 py-1 md:px-5 md:py-1.5 bg-stone-50 rounded-[2rem] border border-stone-100 shrink-0 shadow-inner">
                    <Clock className="w-3.5 h-3.5 md:w-[18px] md:h-[18px] text-stone-300" />
                    <span className="text-sm md:text-lg font-black text-stone-800 tabular-nums whitespace-nowrap">
                        {Math.round(totalMinutes)}
                        <span className="text-stone-400 text-[8px] md:text-[10px] font-bold ml-1 md:ml-1.5 uppercase tracking-tighter">min</span>
                    </span>
                </div>
            </div>
        </div>
    );
};
