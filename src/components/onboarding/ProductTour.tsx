import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { Button } from '../buttons/Button';

export interface TourStep {
    /** DOM ID of the target element to highlight */
    target: string;
    /** Header title of the tour step */
    title: string;
    /** Primary content of the tour step */
    content: React.ReactNode;
    /** Where to place the popover relative to the target */
    placement?: 'top' | 'bottom' | 'left' | 'right' | 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'center';
    /** If true, clicking the target element will automatically advance the tour */
    nextOnTargetClick?: boolean;
    /** Optional callback when advancing from this step */
    onNext?: () => void;
}

export interface ProductTourProps {
    /** The sequence of steps for this tour */
    steps: TourStep[];
    /** Whether the tour is currently active */
    isOpen: boolean;
    /** Callback when the tour is successfully completed */
    onComplete: () => void;
    /** Callback when the user skips the tour */
    onSkip: () => void;
    /** Custom z-index for the tour portal */
    zIndex?: number;
    className?: string;
}

/**
 * ProductTour Component
 * 
 * A high-fidelity engine for guided product walkthroughs.
 * Features:
 * - Dynamic spotlight highlighting target elements.
 * - Intelligent popover positioning with boundary clamping.
 * - Support for auto-advancing on target interaction.
 * - Smooth framer-motion animations.
 */
export const ProductTour: React.FC<ProductTourProps> = ({ 
    steps, 
    isOpen, 
    onComplete, 
    onSkip, 
    zIndex = 9999,
    className
}) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
    const [popoverStyle, setPopoverStyle] = useState<React.CSSProperties>({});
    const [showHint, setShowHint] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);
    
    // Reset state on open
    useEffect(() => {
        if (isOpen) {
            setCurrentStep(0);
            setShowHint(false);
        }
    }, [isOpen]);

    const step = steps[currentStep];

    const updatePosition = useCallback(() => {
        if (!step) return;
        const el = document.getElementById(step.target);
        
        if (el) {
            const rect = el.getBoundingClientRect();
            setTargetRect(rect);
            
            // Scroll target into view if it's not mostly visible
            el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });

            // Calculate Popover Position
            const padding = 16;
            const popoverWidth = 340;
            const popoverHeight = popoverRef.current?.offsetHeight || 160;
            const placement = step.placement || 'bottom';
            
            let top = 0;
            let left = 0;

            switch (placement) {
                case 'bottom':
                    top = rect.bottom + padding;
                    left = rect.left + (rect.width / 2) - (popoverWidth / 2);
                    break;
                case 'bottom-left':
                    top = rect.bottom + padding;
                    left = rect.left;
                    break;
                case 'bottom-right':
                    top = rect.bottom + padding;
                    left = rect.right - popoverWidth;
                    break;
                case 'top':
                    top = rect.top - padding - popoverHeight;
                    left = rect.left + (rect.width / 2) - (popoverWidth / 2);
                    break;
                case 'top-left':
                    top = rect.top - padding - popoverHeight;
                    left = rect.left;
                    break;
                case 'top-right':
                    top = rect.top - padding - popoverHeight;
                    left = rect.right - popoverWidth;
                    break;
                case 'left':
                    top = rect.top + (rect.height / 2) - (popoverHeight / 2);
                    left = rect.left - popoverWidth - padding;
                    break;
                case 'right':
                    top = rect.top + (rect.height / 2) - (popoverHeight / 2);
                    left = rect.right + padding;
                    break;
                case 'center':
                    top = rect.top + (rect.height / 2) - (popoverHeight / 2);
                    left = rect.left + (rect.width / 2) - (popoverWidth / 2);
                    break;
            }

            // Clamping
            const margin = 16;
            left = Math.max(margin, Math.min(left, window.innerWidth - popoverWidth - margin));
            top = Math.max(margin, Math.min(top, window.innerHeight - popoverHeight - margin));

            setPopoverStyle({ top, left, width: popoverWidth });
        } else {
            setTargetRect(null);
        }
    }, [step]);

    // Position tracking listeners
    useEffect(() => {
        if (!isOpen) return;
        
        const update = () => updatePosition();
        update(); // Initial call
        
        const interval = setInterval(update, 500); // Poll for layout shifts
        window.addEventListener('resize', update);
        window.addEventListener('scroll', update, true);

        return () => {
             clearInterval(interval);
             window.removeEventListener('resize', update);
             window.removeEventListener('scroll', update, true);
        };
    }, [isOpen, currentStep, updatePosition]);

    // Target click detection
    useEffect(() => {
        if (!step?.nextOnTargetClick || !targetRect) return;

        const el = document.getElementById(step.target);
        if (!el) return;

        const handler = () => {
             if (step.onNext) step.onNext();
             const isLast = currentStep === steps.length - 1;
             if (!isLast) {
                 setTimeout(() => setCurrentStep(s => s + 1), 300);
             } else {
                 onComplete();
             }
        };

        el.addEventListener('click', handler, { once: true });
        return () => el.removeEventListener('click', handler);
    }, [step, currentStep, steps.length, onComplete, targetRect]);

    if (!isOpen || !step) return null;

    return createPortal(
        <div 
            className={clsx("fixed inset-0 pointer-events-none", className)} 
            style={{ zIndex }}
        >
             {/* Backdrop with Spotlight */}
             <AnimatePresence>
                 {targetRect && (
                     <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute bg-black/60 shadow-[0_0_0_9999px_rgba(0,0,0,0.6)] cursor-pointer pointer-events-auto"
                        style={{
                            top: targetRect.top - 6,
                            left: targetRect.left - 6,
                            width: targetRect.width + 12,
                            height: targetRect.height + 12,
                            borderRadius: '12px',
                            border: '2px solid rgba(129, 140, 248, 0.8)'
                        }}
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowHint(true);
                            setTimeout(() => setShowHint(false), 2000);
                        }}
                     />
                 )}
             </AnimatePresence>

             {/* Popover Step */}
             <AnimatePresence mode="wait">
                 <motion.div 
                    ref={popoverRef}
                    key={currentStep}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="absolute bg-white p-6 rounded-2xl shadow-2xl flex flex-col gap-5 pointer-events-auto border border-stone-100"
                    style={popoverStyle}
                 >
                    <div>
                        <h3 className="font-extrabold text-xl text-stone-900 leading-tight">{step.title}</h3>
                        <div className="text-stone-600 text-sm mt-2 leading-relaxed font-medium">
                            {step.content}
                        </div>
                        {showHint && (
                            <motion.div 
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-3 text-xs text-indigo-600 font-bold uppercase tracking-wider flex items-center gap-1"
                            >
                                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-pulse" />
                                Click Next to continue
                            </motion.div>
                        )}
                    </div>

                    <div className="flex justify-between items-center pt-5 border-t border-stone-100">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                                {Array.from({ length: steps.length }).map((_, i) => (
                                    <div 
                                        key={i} 
                                        className={clsx(
                                            "h-1.5 rounded-full transition-all",
                                            i === currentStep ? "w-6 bg-indigo-600" : "w-1.5 bg-stone-200"
                                        )} 
                                    />
                                ))}
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                             <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={onSkip}
                                className="text-stone-400 font-bold hover:text-stone-600"
                            >
                                Skip
                            </Button>

                            <Button 
                                size="sm" 
                                variant="primary"
                                onClick={() => {
                                    if (step.onNext) step.onNext();
                                    if (currentStep < steps.length - 1) {
                                        setCurrentStep(s => s + 1);
                                    } else {
                                        onComplete();
                                    }
                                }}
                            >
                                {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
                            </Button>
                        </div>
                    </div>
                 </motion.div>
             </AnimatePresence>
        </div>,
        document.body
    );
};
