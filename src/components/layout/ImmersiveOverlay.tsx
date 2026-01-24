import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { Button } from '../buttons/Button';

export interface ImmersiveOverlayProps {
    /** Whether the overlay is active */
    isOpen: boolean;
    /** The primary title of the encounter/break */
    title: string;
    /** Optional secondary text or quip */
    subtitle?: string;
    /** Central icon or graphic */
    icon?: React.ReactNode;
    /** Timer or duration display element */
    timer?: React.ReactNode;
    /** Optional badge text or element (e.g. "Active Quest") */
    badge?: React.ReactNode;
    /** Primary action button props */
    primaryAction: {
        label: string;
        onClick: () => void;
        icon?: React.ReactNode;
    };
    /** Secondary action button props */
    secondaryAction?: {
        label: string;
        onClick: () => void;
        icon?: React.ReactNode;
    };
    /** Background theme color (tailored for specific encounter types) */
    themeColor?: 'emerald' | 'violet' | 'indigo' | 'stone';
    className?: string;
    /** Optional additional content (e.g. XP rewards, quips) */
    children?: React.ReactNode;
}

const themeStyles = {
    emerald: {
        bg: 'bg-emerald-900/95',
        glow: 'bg-emerald-500',
        text: 'text-emerald-50',
        iconBg: 'bg-white/10',
        badgeBg: 'bg-black/20',
        badgeText: 'text-emerald-100',
    },
    violet: {
        bg: 'bg-violet-900/95',
        glow: 'bg-fuchsia-500',
        text: 'text-violet-50',
        iconBg: 'bg-white/10',
        badgeBg: 'bg-black/20',
        badgeText: 'text-fuchsia-100',
    },
    indigo: {
        bg: 'bg-indigo-900/95',
        glow: 'bg-indigo-500',
        text: 'text-indigo-50',
        iconBg: 'bg-white/10',
        badgeBg: 'bg-black/20',
        badgeText: 'text-indigo-100',
    },
    stone: {
        bg: 'bg-stone-900/95',
        glow: 'bg-stone-500',
        text: 'text-stone-50',
        iconBg: 'bg-white/10',
        badgeBg: 'bg-white/10',
        badgeText: 'text-stone-100',
    }
};

/**
 * ImmersiveOverlay Component
 * 
 * A full-screen take-over used for focused encounters like breaks, 
 * pomodoro sessions, or active quests.
 * Features a "breathing" background and high-impact central focus.
 */
export const ImmersiveOverlay: React.FC<ImmersiveOverlayProps> = ({
    isOpen,
    title,
    subtitle,
    icon,
    timer,
    badge,
    primaryAction,
    secondaryAction,
    themeColor = 'indigo',
    className,
    children
}) => {
    const theme = themeStyles[themeColor];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={clsx(
                        "fixed inset-0 z-[100] backdrop-blur-md flex flex-col items-center justify-center text-white overflow-hidden",
                        theme.bg,
                        className
                    )}
                >
                    {/* Background Effects */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {/* Rotating Gradient for Quest (Violet) */}
                        {themeColor === 'violet' && (
                            <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(139,92,246,0.1)_180deg,transparent_360deg)] opacity-30"
                            />
                        )}

                        {/* Breathing Background Effect */}
                        <motion.div 
                            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className={clsx(
                                "absolute inset-0 rounded-full blur-[140px] pointer-events-none",
                                theme.glow
                            )}
                            style={{ transform: 'translate(-50%, -50%)', top: '50%', left: '50%', width: '70vw', height: '70vw' }}
                        />
                    </div>

                    <div className="relative z-10 flex flex-col items-center max-w-lg w-full p-8 text-center space-y-10">
                        
                        {/* Header: Badge */}
                        {badge && (
                            <motion.div 
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className={clsx(
                                    "flex items-center gap-2 mb-2 backdrop-blur-md px-5 py-2 rounded-full border border-white/10",
                                    theme.badgeBg
                                )}
                            >
                                <span className={clsx("text-xs font-black tracking-widest uppercase", theme.badgeText)}>
                                    {badge}
                                </span>
                            </motion.div>
                        )}

                        {/* Central Icon */}
                        {icon && (
                            <motion.div 
                                initial={{ scale: 0, rotate: -15 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                className={clsx(
                                    "p-10 rounded-[3rem] backdrop-blur-2xl border border-white/20 shadow-2xl",
                                    theme.iconBg
                                )}
                            >
                                {icon}
                            </motion.div>
                        )}

                        <div className="space-y-4">
                            <motion.h2 
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-5xl font-black tracking-tighter leading-none"
                            >
                                {title}
                            </motion.h2>
                            {subtitle && (
                                <motion.p 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className={clsx("text-xl font-medium opacity-80 italic", theme.text)}
                                >
                                    {subtitle}
                                </motion.p>
                            )}
                            
                            {timer && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="text-6xl font-mono font-black tracking-widest mt-8 flex items-center justify-center gap-4"
                                >
                                    {timer}
                                </motion.div>
                            )}
                            {children}
                        </div>

                        {/* Actions */}
                        <div className="grid grid-cols-2 gap-4 w-full pt-6">
                            {secondaryAction && (
                                <Button
                                    variant="ghost"
                                    onClick={secondaryAction.onClick}
                                    className="flex-1 py-7 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-bold text-white/70"
                                >
                                    {secondaryAction.icon && <span className="mr-2">{secondaryAction.icon}</span>}
                                    {secondaryAction.label}
                                </Button>
                            )}
                            <Button
                                variant="primary"
                                onClick={primaryAction.onClick}
                                className={clsx(
                                    "py-7 rounded-2xl bg-white text-stone-900 hover:bg-stone-50 transition-all font-black text-xl shadow-2xl shadow-black/20",
                                    !secondaryAction && "col-span-2"
                                )}
                            >
                                {primaryAction.icon && <span className="mr-2">{primaryAction.icon}</span>}
                                {primaryAction.label}
                            </Button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
