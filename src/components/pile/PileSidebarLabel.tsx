import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export interface PileSidebarLabelProps {
    time: string | Date;
    location?: string;
    isMobile?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

/**
 * PileSidebarLabel Component
 * 
 * A side-aligned label for stack views, typically showing the time and location
 * of the activity.
 */
export const PileSidebarLabel: React.FC<PileSidebarLabelProps> = ({
    time,
    location,
    isMobile,
    className,
    style
}) => {
    const timeStr = typeof time === 'string' 
        ? time 
        : time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).replace(' ', '');

    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className={clsx(
                "w-[100px] text-right flex flex-col items-end justify-center pointer-events-none",
                isMobile ? "w-[50px] left-[-90px]" : "left-[-120px]",
                className
            )}
            style={style}
        >
            <span className={clsx(
                "font-black text-stone-300 font-mono tracking-tighter block leading-none",
                isMobile ? "text-xs text-stone-400" : "text-xl"
            )}>
                {timeStr}
            </span>
            
            {!isMobile && location && (
                <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-stone-400 mt-1">
                    {location} <MapPin size={10} />
                </span>
            )}
        </motion.div>
    );
};
