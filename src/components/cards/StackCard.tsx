/**
 * StackCard Component
 * 
 * An animated card for pile-style stacking layouts.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

export interface StackCardProps {
    children: React.ReactNode;
    className?: string;
    rotation?: number;
    offsetX?: number;
    zIndex?: number;
    height?: number | string;
    isExpanded?: boolean;
    active?: boolean;
    onClick?: () => void;
}

export const StackCard: React.FC<StackCardProps> = ({
    children,
    className,
    rotation = 0,
    offsetX = 0,
    zIndex = 0,
    height,
    isExpanded,
    active,
    onClick,
}) => (
    <motion.div
        layout
        animate={{
            rotate: isExpanded ? rotation : rotation / 2,
            x: isExpanded ? offsetX : 0,
            scale: isExpanded ? 1 : 0.98,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        className={clsx(
            'bg-white rounded-3xl border shadow-2xl cursor-pointer transition-shadow',
            active ? 'border-indigo-500 ring-4 ring-indigo-500/10' : 'border-stone-100',
            isExpanded ? 'hover:shadow-indigo-500/10' : 'hover:brightness-95',
            className
        )}
        style={{ zIndex, height }}
        onClick={onClick}
    >
        {children}
    </motion.div>
);
