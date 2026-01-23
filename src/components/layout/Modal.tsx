/**
 * Modal Component
 * 
 * Reusable modal dialog container.
 */

import React, { useEffect } from 'react';
import { clsx } from 'clsx';

export interface ModalProps {
    onClose: () => void;
    children: React.ReactNode;
    className?: string;
    overlayClassName?: string;
    fullScreenMobile?: boolean;
}

export const Modal: React.FC<ModalProps> = ({ 
    onClose, 
    children, 
    className,
    overlayClassName,
    fullScreenMobile = true
}) => {
    // Close on escape
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    // Close on overlay click
    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div 
            className={clsx(
                'fixed inset-0 bg-stone-900/40 flex items-center justify-center backdrop-blur-sm animate-in fade-in zoom-in duration-200',
                fullScreenMobile ? 'p-0 md:p-4' : 'p-4',
                overlayClassName || 'z-50'
            )}
            onClick={handleOverlayClick}
        >
            <div 
                className={clsx(
                    'bg-white shadow-2xl w-full overflow-hidden flex flex-col',
                    fullScreenMobile ? 'h-full md:h-auto md:max-h-[90vh] rounded-none md:rounded-2xl' : 'max-h-[90vh] rounded-2xl',
                    className || 'max-w-lg'
                )}
            >
                {children}
            </div>
        </div>
    );
};
