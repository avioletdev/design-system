import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { X } from 'lucide-react';

export interface DrawerProps {
    /** Whether the drawer is open */
    isOpen: boolean;
    /** Close handler */
    onClose: () => void;
    /** Optional title in the header */
    title?: string;
    /** Drawer content */
    children: React.ReactNode;
    /** Side to slide from on mobile/desktop */
    side?: 'bottom' | 'right' | 'top';
    /** Whether the drawer should take over the full screen */
    fullScreen?: boolean;
    className?: string;
}

/**
 * Drawer component that acts as a Bottom Sheet on mobile and a side drawer on desktop.
 * Uses Framer Motion for smooth entrance and exit animations.
 */
export const Drawer: React.FC<DrawerProps> = ({
    isOpen,
    onClose,
    title,
    children,
    side = 'bottom',
    fullScreen = false,
    className
}) => {
    const isBottom = side === 'bottom';
    const isTop = side === 'top';

    const getInitialPos = () => {
        if (isBottom) return { y: '100%' };
        if (isTop) return { y: '-100%' };
        return { x: '100%' };
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-[150]"
                    />

                    {/* Drawer Content */}
                    <motion.div
                        initial={getInitialPos()}
                        animate={{ x: 0, y: 0 }}
                        exit={getInitialPos()}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className={clsx(
                            "fixed bg-white z-[160] shadow-2xl flex flex-col",
                            fullScreen ? "inset-0" : [
                                isBottom && "inset-x-0 bottom-0 rounded-t-[2.5rem] max-h-[90vh]",
                                isTop && "inset-x-0 top-0 rounded-b-[2rem] max-h-[90vh]",
                                side === 'right' && "inset-y-0 right-0 w-80"
                            ],
                            className
                        )}
                    >
                        {/* Drag Handle for Bottom Sheet */}
                        {isBottom && !fullScreen && (
                            <div className="w-12 h-1.5 bg-stone-200 rounded-full mx-auto mt-4 shrink-0" />
                        )}

                        {/* Header */}
                        {(title || !fullScreen) && (
                            <div className="flex items-center justify-between p-6 pb-2">
                                {title ? (
                                    <h3 className="text-xl font-black text-stone-900 tracking-tight">{title}</h3>
                                ) : <div />}
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        )}

                        {/* Scrollable Content */}
                        <div className={clsx(
                            "flex-1 overflow-y-auto",
                            !fullScreen && "p-6 pt-0"
                        )}>
                            {children}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
