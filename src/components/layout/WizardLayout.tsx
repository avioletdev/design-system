import React from 'react';
import { clsx } from 'clsx';
import { Modal } from './Modal';
import { Button } from '../buttons/Button';
import { motion, AnimatePresence } from 'framer-motion';

export interface WizardLayoutProps {
    /** Whether the wizard is open */
    isOpen: boolean;
    /** Callback when the wizard is closed/cancelled */
    onClose: () => void;
    /** Current step number (1-based) */
    currentStep: number;
    /** Total number of steps */
    totalSteps: number;
    /** Header content (e.g. title, budget) */
    header?: React.ReactNode;
    /** Main content of the current step */
    children: React.ReactNode;
    /** Label for the 'Next' button */
    nextLabel?: string;
    /** Icon for the 'Next' button */
    nextIcon?: React.ReactNode;
    /** Callback when 'Next' is clicked */
    onNext: () => void;
    /** Callback when 'Back' is clicked */
    onBack?: () => void;
    /** Whether the 'Next' button is disabled */
    isNextDisabled?: boolean;
    /** Whether the 'Next' button is loading */
    isNextLoading?: boolean;
    /** Maximum width of the wizard modal */
    maxWidth?: string;
    className?: string;
}

/**
 * WizardLayout Component
 * 
 * A structured modal layout for multi-step flows.
 * Provides a standard header area, scrollable body, and a sticky footer
 * with progress-aware navigation.
 */
export const WizardLayout: React.FC<WizardLayoutProps> = ({
    isOpen,
    onClose,
    currentStep,
    totalSteps,
    header,
    children,
    nextLabel = 'Next',
    nextIcon,
    onNext,
    onBack,
    isNextDisabled = false,
    isNextLoading = false,
    maxWidth = 'max-w-2xl',
    className
}) => {
    if (!isOpen) return null;

    return (
        <Modal 
            onClose={onClose} 
            className={clsx(maxWidth, className)}
        >
            {/* Header Area */}
            {header && (
                <div className="flex-none">
                    {header}
                </div>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 min-h-0">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer Area */}
            <div className="p-4 border-t border-stone-100 bg-stone-50 flex justify-between items-center shrink-0">
                {/* Progress Indicator */}
                <div className="flex gap-1">
                    {Array.from({ length: totalSteps }).map((_, i) => (
                        <div 
                            key={i}
                            className={clsx(
                                "h-1.5 rounded-full transition-all duration-300",
                                i + 1 === currentStep ? "w-8 bg-indigo-600" : "w-1.5 bg-stone-200"
                            )}
                        />
                    ))}
                </div>

                <div className="flex gap-3">
                    {onBack && currentStep > 1 && (
                        <Button 
                            variant="ghost" 
                            onClick={onBack}
                            disabled={isNextLoading}
                        >
                            Back
                        </Button>
                    )}
                    {!onBack && currentStep === 1 && (
                         <Button 
                            variant="ghost" 
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                    )}
                    <Button 
                        variant="primary"
                        onClick={onNext}
                        disabled={isNextDisabled}
                        isLoading={isNextLoading}
                        className="min-w-[120px]"
                    >
                        {nextLabel}
                        {nextIcon && <span className="ml-2">{nextIcon}</span>}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};
