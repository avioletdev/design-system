import React from 'react';
import { Play, Pause, RotateCcw, Zap } from 'lucide-react';
import clsx from 'clsx';

export interface TimerProps {
    mode: 'countdown' | 'timer';
    remainingTime: number; // in seconds
    totalTime?: number;    // only needed for countdown visualization
    isRunning: boolean;
    onStart: () => void;
    onPause: () => void;
    onReset: () => void;
    label?: string;
    subLabel?: string;
    compact?: boolean;
    variant?: 'indigo' | 'green' | 'amber';
    showWarning?: boolean;
    warningText?: string;
    className?: string;
}

/**
 * Timer Component
 * 
 * A visual timer/countdown component with circular progress.
 */
export const Timer: React.FC<TimerProps> = ({
    mode,
    remainingTime,
    totalTime = 0,
    isRunning,
    onStart,
    onPause,
    onReset,
    label,
    subLabel,
    compact = false,
    variant = 'indigo',
    showWarning = false,
    warningText,
    className
}) => {
    const progress = mode === 'countdown' && totalTime > 0 
        ? (remainingTime / totalTime) * 100 
        : 100;

    const minutes = Math.floor(Math.abs(remainingTime) / 60);
    const seconds = Math.abs(remainingTime) % 60;
    const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    const variantClasses = {
        indigo: {
            stroke: 'text-indigo-500',
            bg: 'bg-indigo-50',
            button: 'bg-indigo-600 hover:bg-indigo-700'
        },
        green: {
            stroke: 'text-green-500',
            bg: 'bg-green-50',
            button: 'bg-green-600 hover:bg-green-700'
        },
        amber: {
            stroke: 'text-amber-500',
            bg: 'bg-amber-50',
            button: 'bg-amber-600 hover:bg-amber-700'
        }
    };

    const colors = variantClasses[variant];
    const strokeDash = compact ? 113 : 754; // circumference for r=18 and r=120
    const dashOffset = mode === 'countdown' 
        ? strokeDash - (strokeDash * progress) / 100 
        : 0;

    if (compact) {
        return (
            <div className={clsx(
                "flex items-center gap-4 p-3 rounded-2xl border-2 transition-all",
                showWarning ? "border-amber-400 bg-amber-50" : "border-stone-100 bg-white",
                className
            )}>
                <div className="relative w-10 h-10">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="20" cy="20" r="18" fill="transparent" stroke="currentColor" strokeWidth="3" className="text-stone-100" />
                        <circle 
                            cx="20" cy="20" r="18" 
                            fill="transparent" 
                            stroke="currentColor" 
                            strokeWidth="3" 
                            strokeDasharray={strokeDash} 
                            strokeDashoffset={dashOffset} 
                            strokeLinecap="round" 
                            className={clsx("transition-all", colors.stroke)} 
                        />
                    </svg>
                    {label && (
                        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black uppercase">
                            {label[0]}
                        </div>
                    )}
                </div>
                <div className="flex-1">
                    <div className="text-sm font-black text-stone-900">{timeStr}</div>
                    <div className="text-[10px] font-bold text-stone-400 uppercase tracking-tighter">{subLabel || mode}</div>
                </div>
                <button 
                    onClick={isRunning ? onPause : onStart} 
                    className="p-2 hover:bg-stone-50 rounded-xl text-stone-600 transition-colors"
                >
                    {isRunning ? <Pause size={16} /> : <Play size={16} />}
                </button>
            </div>
        );
    }

    return (
        <div className={clsx("flex flex-col items-center space-y-8 py-4", className)}>
            <div className="relative w-64 h-64">
                <svg className="w-full h-full transform -rotate-90">
                    <circle cx="128" cy="128" r="120" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-stone-100" />
                    <circle 
                        cx="128" cy="128" r="120" 
                        fill="transparent" 
                        stroke="currentColor" 
                        strokeWidth="8" 
                        strokeDasharray={strokeDash} 
                        strokeDashoffset={dashOffset} 
                        strokeLinecap="round" 
                        className={clsx("transition-all duration-1000 ease-linear", colors.stroke)} 
                    />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-1">
                    <span className="text-6xl font-black text-stone-900 tracking-tighter">
                        {timeStr}
                    </span>
                    {(label || subLabel) && (
                        <div className={clsx("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest", colors.bg, colors.stroke)}>
                            {label || subLabel}
                        </div>
                    )}
                    {showWarning && (
                         <div className="mt-2 flex items-center gap-1 text-amber-600 animate-pulse">
                            <Zap size={14} fill="currentColor" />
                            <span className="text-[10px] font-black uppercase tracking-tight">{warningText || 'Warning'}</span>
                         </div>
                    )}
                </div>
            </div>

            <div className="relative flex items-center justify-center w-full max-w-[16rem]">
                <button 
                    onClick={isRunning ? onPause : onStart} 
                    className={clsx(
                        "p-8 rounded-[2.5rem] shadow-2xl transition-all active:scale-95 group z-10",
                        colors.button
                    )}
                >
                    {isRunning ? <Pause size={32} className="text-white fill-white" /> : <Play size={32} className="text-white fill-white ml-1" />}
                </button>
                
                <button 
                    onClick={onReset} 
                    className="absolute right-0 p-4 bg-stone-100 text-stone-500 rounded-3xl hover:bg-stone-200 transition-all active:scale-90" 
                    title="Reset"
                >
                    <RotateCcw size={20} />
                </button>
            </div>
        </div>
    );
};
