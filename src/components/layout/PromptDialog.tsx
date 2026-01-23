/**
 * PromptDialog Component
 * 
 * A dumb prompt dialog with input field. State managed externally.
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { Button } from '../buttons';

export interface PromptDialogProps {
    open: boolean;
    title: string;
    message: string;
    placeholder?: string;
    defaultValue?: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: (value: string) => void;
    onCancel: () => void;
}

export const PromptDialog: React.FC<PromptDialogProps> = ({
    open,
    title,
    message,
    placeholder,
    defaultValue = '',
    confirmText = 'OK',
    cancelText = 'Cancel',
    onConfirm,
    onCancel,
}) => {
    const [value, setValue] = useState(defaultValue);

    useEffect(() => {
        if (open) {
            setValue(defaultValue);
        }
    }, [open, defaultValue]);

    const handleConfirm = () => {
        onConfirm(value);
        setValue('');
    };

    const handleCancel = () => {
        onCancel();
        setValue('');
    };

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
                        <div className="p-6 flex flex-col items-center text-center bg-indigo-50 border-b border-indigo-100">
                            <div className="mb-4 bg-white p-3 rounded-xl shadow-sm">
                                <Info size={32} className="text-indigo-500" />
                            </div>
                            <h3 className="text-xl font-bold text-stone-900 mb-2">{title}</h3>
                            <p className="text-stone-600">{message}</p>
                            <input
                                type="text"
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                placeholder={placeholder}
                                className="mt-4 w-full px-4 py-2 border-2 border-indigo-200 rounded-lg outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleConfirm();
                                    if (e.key === 'Escape') handleCancel();
                                }}
                            />
                        </div>
                        <div className="p-4 bg-white flex gap-3 justify-center">
                            <Button variant="ghost" onClick={handleCancel} className="flex-1">
                                {cancelText}
                            </Button>
                            <Button variant="primary" onClick={handleConfirm} className="flex-1">
                                {confirmText}
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
