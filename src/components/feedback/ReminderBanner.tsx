import React from 'react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

export interface ReminderBannerProps {
    /** Whether the banner is active */
    isOpen: boolean;
    /** The reminder message */
    message: string;
    /** Optional secondary text (e.g. "Starting: Meeting") */
    subtitle?: string;
    /** Leading icon */
    icon?: React.ReactNode;
    /** Trailing action element (e.g. close button) */
    action?: React.ReactNode;
    /** Visual variant */
    variant?: 'info' | 'warning' | 'danger';
    className?: string;
}

const variantStyles = {
    info: 'bg-indigo-600/95 text-white shadow-indigo-200',
    warning: 'bg-amber-500/95 text-white shadow-amber-200',
    danger: 'bg-red-500/95 text-white shadow-red-200',
};

/**
 * ReminderBanner Component
 * 
 * A bottom-centered, non-blocking notification for time-sensitive reminders.
 */
export const ReminderBanner: React.FC<ReminderBannerProps> = ({
    isOpen,
    message,
    subtitle,
    icon,
    action,
    variant = 'info',
    className
}) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4">
                    <motion.div 
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className={clsx(
                            "flex items-center gap-4 p-4 rounded-2xl shadow-xl backdrop-blur-md",
                            variantStyles[variant],
                            className
                        )}
                    >
                        {icon && <div className="shrink-0">{icon}</div>}
                        
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm leading-tight truncate">
                                {message}
                            </h4>
                            {subtitle && (
                                <p className="text-xs opacity-90 truncate mt-0.5">
                                    {subtitle}
                                </p>
                            )}
                        </div>

                        {action && (
                            <div className="shrink-0 ml-2">
                                {action}
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
