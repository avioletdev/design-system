/**
 * Floating Action Button Component
 */

import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

export interface FloatingButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    variant?: 'primary' | 'secondary';
    size?: 'sm' | 'md' | 'lg';
    position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({
    children,
    onClick,
    className,
    variant = 'primary',
    size = 'md',
    position = 'bottom-right',
}) => {
    const positionClasses = {
        'bottom-right': 'fixed bottom-6 right-6',
        'bottom-left': 'fixed bottom-6 left-6',
        'bottom-center': 'fixed bottom-6 left-1/2 -translate-x-1/2',
    };

    const sizeClasses = {
        sm: 'w-10 h-10',
        md: 'w-14 h-14',
        lg: 'w-16 h-16',
    };

    const variantClasses = {
        primary: 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700',
        secondary: 'bg-white text-stone-700 shadow-lg border border-stone-200 hover:bg-stone-50',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={clsx(
                'rounded-full flex items-center justify-center transition-colors z-40',
                positionClasses[position],
                sizeClasses[size],
                variantClasses[variant],
                className
            )}
        >
            {children}
        </motion.button>
    );
};
