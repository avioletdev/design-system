import React from 'react';
import { IconSelector, type IconOption } from '../inputs/IconSelector';

export interface TimelineEditorProps {
    start: string;
    end: string;
    onStartChange: (value: string) => void;
    onEndChange: (value: string) => void;
    
    travelMode?: string;
    travelTime: string;
    onTravelModeChange: (value: string | undefined) => void;
    onTravelTimeChange: (value: string) => void;
    
    prepType?: string;
    prepTime: string;
    onPrepTypeChange: (value: string | undefined) => void;
    onPrepTimeChange: (value: string) => void;

    travelOptions: IconOption[];
    prepOptions: IconOption[];
}

/**
 * TimelineEditor Component
 * 
 * Integrated form for scheduling event times with prep and travel controls.
 * Replicates the EventEditor from the main app.
 */
export const TimelineEditor: React.FC<TimelineEditorProps> = ({
    start,
    end,
    onStartChange,
    onEndChange,
    travelMode,
    travelTime,
    onTravelModeChange,
    onTravelTimeChange,
    prepType,
    prepTime,
    onPrepTypeChange,
    onPrepTimeChange,
    travelOptions,
    prepOptions
}) => {
    return (
        <div className='p-4 md:p-6 bg-white rounded-2xl border border-stone-100 shadow-sm space-y-4 md:space-y-6'>
            {/* Prep Phase */}
            <div className="flex gap-3 md:gap-4 group">
                <div className="flex flex-col items-center pt-2">
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-indigo-200" />
                    <div className="w-0.5 flex-1 bg-stone-100 my-1" />
                </div>
                <div className="flex-1 space-y-3">
                    <label className='text-[9px] md:text-[10px] font-black text-stone-400 uppercase tracking-widest block'>Prep & Travel</label>
                    
                    {/* Travel Control */}
                    <div className="flex items-center gap-2">
                        <IconSelector
                            options={travelOptions}
                            value={travelMode}
                            onChange={onTravelModeChange}
                            activeColor="indigo"
                        />
                        <input 
                            type="number" 
                            placeholder="Min"
                            value={travelTime} 
                            onChange={(e) => onTravelTimeChange(e.target.value)}
                            className="w-14 md:w-16 p-1 md:p-1.5 bg-stone-50 rounded-lg text-xs md:text-sm font-bold text-center outline-none focus:ring-2 focus:ring-indigo-100"
                        />
                        <span className="text-[10px] md:text-xs font-bold text-stone-400 w-8 md:w-10">Travel</span>
                    </div>

                    {/* Prep Control */}
                    <div className="flex items-center gap-2">
                        <IconSelector
                            options={prepOptions}
                            value={prepType}
                            onChange={onPrepTypeChange}
                            activeColor="amber"
                        />
                        <input 
                            type="number" 
                            placeholder="Min"
                            value={prepTime} 
                            onChange={(e) => onPrepTimeChange(e.target.value)}
                            className="w-14 md:w-16 p-1 md:p-1.5 bg-stone-50 rounded-lg text-xs md:text-sm font-bold text-center outline-none focus:ring-2 focus:ring-amber-100"
                        />
                        <span className="text-[10px] md:text-xs font-bold text-stone-400 w-8 md:w-10">Prep</span>
                    </div>
                </div>
            </div>

            {/* Event Start */}
            <div className="flex gap-3 md:gap-4 group">
                <div className="flex flex-col items-center pt-2">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border-2 border-indigo-500 bg-white z-10" />
                    <div className="w-0.5 flex-1 bg-stone-100 my-1" />
                </div>
                <div className="flex-1">
                    <label className='text-[9px] md:text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-1 md:mb-2'>Event Start</label>
                    <input 
                        type="datetime-local" 
                        value={start} 
                        onChange={(e) => onStartChange(e.target.value)} 
                        className="w-full text-xs md:text-sm font-bold text-stone-700 bg-stone-50 rounded p-1.5 md:p-2 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none transition-all" 
                    />
                </div>
            </div>

            {/* Event End */}
            <div className="flex gap-3 md:gap-4 group">
                <div className="flex flex-col items-center pt-2">
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-stone-300" />
                </div>
                <div className="flex-1">
                    <label className='text-[9px] md:text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-1 md:mb-2'>Event End</label>
                    <input 
                        type="datetime-local" 
                        value={end} 
                        onChange={(e) => onEndChange(e.target.value)} 
                        className="w-full text-xs md:text-sm font-bold text-stone-700 bg-stone-50 rounded p-1.5 md:p-2 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none transition-all" 
                    />
                </div>
            </div>
        </div>
    );
};
