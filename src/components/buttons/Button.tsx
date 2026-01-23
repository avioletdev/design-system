/**
 * Button Component
 * 
 * A versatile button with multiple variants and sizes.
 * Includes micro-interactions via Framer Motion.
 * 
 * Note: This is a "dumb" component. Sound effects or other
 * side effects should be handled via onClick in the consuming app.
 */

import React from 'react';
import { twMerge } from 'tailwind-merge';
import { motion, type HTMLMotionProps } from 'framer-motion';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'save' | 'cancel' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'premium';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    children?: React.ReactNode;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-indigo-600 text-white shadow-indigo-200 hover:bg-indigo-700',
    secondary: 'bg-white text-stone-700 border border-stone-200 shadow-stone-100 hover:bg-stone-50',
    danger: 'bg-red-500 text-white shadow-red-100 hover:bg-red-600',
    ghost: 'bg-transparent text-stone-500 shadow-none border-none hover:text-stone-800 hover:bg-transparent',
    save: 'bg-emerald-600 text-white shadow-emerald-200 hover:bg-emerald-700',
    cancel: 'bg-stone-200 text-stone-700 hover:bg-stone-300',
    success: 'bg-emerald-500 text-white shadow-emerald-100',
};

const sizeStyles: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base',
    icon: 'p-2',
    premium: 'px-10 py-3 text-[10px] uppercase tracking-[0.2em]',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
    className,
    variant = 'primary',
    size = 'md',
    children,
    isLoading,
    leftIcon,
    rightIcon,
    ...props
}, ref) => (
    <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        className={twMerge(
            'relative inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-md',
            variantStyles[variant],
            sizeStyles[size],
            className
        )}
        disabled={isLoading || props.disabled}
        {...props}
    >
        {isLoading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
            <>
                {leftIcon && <span className="shrink-0">{leftIcon}</span>}
                {children}
                {rightIcon && <span className="shrink-0">{rightIcon}</span>}
            </>
        )}
    </motion.button>
));

Button.displayName = 'Button';
