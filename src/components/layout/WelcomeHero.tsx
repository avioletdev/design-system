import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import type { LucideIcon } from 'lucide-react';

export interface WelcomeHeroAction {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
    variant?: 'primary' | 'secondary';
    className?: string;
}

export interface WelcomeHeroProps {
    /** Whether the hero/modal is open */
    isOpen?: boolean;
    /** Large icon to display in the header */
    icon: LucideIcon;
    /** Main greeting title */
    title: string;
    /** Supporting description */
    subtitle: string;
    /** Action buttons below the text */
    actions: WelcomeHeroAction[];
    /** Background gradient classes for the header */
    gradientClassName?: string;
    /** Additional classes for the container */
    className?: string;
    /** Optional callback when backdrop is clicked */
    onBackdropClick?: () => void;
}

/**
 * WelcomeHero Component
 * 
 * A high-impact greeting component typically used for morning check-ins,
 * onboarding, or milestones. Combines a vibrant header with specialized actions.
 */
export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
    isOpen = true,
    icon: Icon,
    title,
    subtitle,
    actions,
    gradientClassName = "from-indigo-500 to-purple-600",
    className,
    onBackdropClick
}) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className={clsx("fixed inset-0 z-[100] flex items-center justify-center p-6", className)}>
                    {/* Backdrop */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"
                        onClick={onBackdropClick}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
                    >
                        {/* Decorative Header */}
                        <div className={clsx(
                            "h-32 bg-gradient-to-br relative overflow-hidden flex items-center justify-center",
                            gradientClassName
                        )}>
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                            <motion.div 
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-white flex flex-col items-center"
                            >
                                <Icon size={48} className="mb-2 text-yellow-300" />
                            </motion.div>
                        </div>

                        <div className="p-8 text-center">
                            <motion.h2 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-3xl font-black text-stone-800 mb-2 tracking-tight"
                            >
                                {title}
                            </motion.h2>
                            
                            <motion.p 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-stone-500 font-medium mb-8"
                            >
                                {subtitle}
                            </motion.p>

                            <div className="space-y-3">
                                {actions.map((action, idx) => (
                                    <motion.button
                                        key={idx}
                                        initial={{ opacity: 0, x: action.variant === 'secondary' ? 20 : -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 + (idx * 0.1) }}
                                        onClick={action.onClick}
                                        className={clsx(
                                            "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all",
                                            action.variant === 'primary' || !action.variant
                                                ? "bg-stone-900 text-white hover:bg-stone-800 shadow-lg shadow-stone-200"
                                                : "bg-white text-stone-500 hover:bg-stone-50",
                                            action.className
                                        )}
                                    >
                                        {action.icon}
                                        {action.label}
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
