/**
 * ConfirmDialog Component
 * 
 * A dumb confirmation dialog. State is managed externally.
 */

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../buttons';

export type ConfirmDialogVariant = 'info' | 'warning' | 'danger' | 'success';

export interface ConfirmDialogProps {
    open: boolean;
    variant?: ConfirmDialogVariant;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const variantConfig = {
    info: { icon: Info, color: 'indigo', bg: 'bg-indigo-50 border-indigo-100' },
    warning: { icon: AlertTriangle, color: 'amber', bg: 'bg-amber-50 border-amber-100' },
    danger: { icon: AlertTriangle, color: 'red', bg: 'bg-red-50 border-red-100' },
    success: { icon: CheckCircle, color: 'emerald', bg: 'bg-emerald-50 border-emerald-100' },
} as const;

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
    open,
    variant = 'info',
    title,
    message,
    confirmText = 'OK',
    cancelText = 'Cancel',
    onConfirm,
    onCancel,
}) => {
    const config = variantConfig[variant];
    const Icon = config.icon;

    return (
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
                    >
                        <div className={clsx('p-6 flex flex-col items-center text-center', config.bg)}>
                            <div className="mb-4 bg-white p-3 rounded-xl shadow-sm">
                                <Icon size={32} className={`text-${config.color}-500`} />
                            </div>
                            <h3 className="text-xl font-bold text-stone-900 mb-2">{title}</h3>
                            <p className="text-stone-600">{message}</p>
                        </div>
                        <div className="p-4 bg-white border-t border-stone-100 flex gap-3 justify-center">
                            <Button variant="ghost" onClick={onCancel} className="flex-1">
                                {cancelText}
                            </Button>
                            <Button
                                variant={variant === 'danger' ? 'danger' : 'primary'}
                                onClick={onConfirm}
                                className="flex-1"
                            >
                                {confirmText}
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
