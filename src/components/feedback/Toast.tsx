/**
 * Toast Component
 * 
 * Container for displaying toast notifications.
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { X, CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface ToastItem {
    id: string;
    message: string;
    variant?: ToastVariant;
    duration?: number;
}

export interface ToastProps {
    toast: ToastItem;
    onDismiss: (id: string) => void;
}

const variantConfig = {
    info: { icon: Info, bg: 'bg-indigo-50', text: 'text-indigo-800', iconColor: 'text-indigo-500' },
    success: { icon: CheckCircle, bg: 'bg-emerald-50', text: 'text-emerald-800', iconColor: 'text-emerald-500' },
    warning: { icon: AlertTriangle, bg: 'bg-amber-50', text: 'text-amber-800', iconColor: 'text-amber-500' },
    error: { icon: XCircle, bg: 'bg-red-50', text: 'text-red-800', iconColor: 'text-red-500' },
};

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
    const config = variantConfig[toast.variant || 'info'];
    const IconComponent = config.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={clsx(
                'flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border',
                config.bg,
                config.text
            )}
        >
            <IconComponent size={18} className={config.iconColor} />
            <span className="flex-1 text-sm font-medium">{toast.message}</span>
            <button
                onClick={() => onDismiss(toast.id)}
                className="p-1 hover:bg-white/50 rounded transition-colors"
            >
                <X size={14} />
            </button>
        </motion.div>
    );
};

export interface ToastContainerProps {
    toasts: ToastItem[];
    onDismiss: (id: string) => void;
    position?: 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center';
}

const positionClasses = {
    'top-right': 'fixed top-4 right-4',
    'top-center': 'fixed top-4 left-1/2 -translate-x-1/2',
    'bottom-right': 'fixed bottom-4 right-4',
    'bottom-center': 'fixed bottom-4 left-1/2 -translate-x-1/2',
};

export const ToastContainer: React.FC<ToastContainerProps> = ({
    toasts,
    onDismiss,
    position = 'top-right'
}) => {
    return (
        <div className={clsx('z-[100] flex flex-col gap-2', positionClasses[position])}>
            <AnimatePresence>
                {toasts.map((toast) => (
                    <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
                ))}
            </AnimatePresence>
        </div>
    );
};
