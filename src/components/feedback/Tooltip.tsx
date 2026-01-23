/**
 * Tooltip Component
 * 
 * Renders content in a portal to avoid overflow issues.
 */

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { clsx } from 'clsx';

export interface TooltipProps {
    children: React.ReactNode;
    content: React.ReactNode;
    position?: 'top' | 'bottom' | 'left' | 'right';
    delay?: number;
    className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
    children,
    content,
    position = 'top',
    delay = 200,
    className
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const [coords, setCoords] = useState({ x: 0, y: 0 });
    const triggerRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showTooltip = () => {
        timeoutRef.current = setTimeout(() => {
            if (triggerRef.current) {
                const rect = triggerRef.current.getBoundingClientRect();
                const scrollX = window.scrollX;
                const scrollY = window.scrollY;

                let x = rect.left + scrollX + rect.width / 2;
                let y = rect.top + scrollY;

                switch (position) {
                    case 'bottom':
                        y = rect.bottom + scrollY + 8;
                        break;
                    case 'left':
                        x = rect.left + scrollX - 8;
                        y = rect.top + scrollY + rect.height / 2;
                        break;
                    case 'right':
                        x = rect.right + scrollX + 8;
                        y = rect.top + scrollY + rect.height / 2;
                        break;
                    default: // top
                        y = rect.top + scrollY - 8;
                }

                setCoords({ x, y });
            }
            setIsVisible(true);
        }, delay);
    };

    const hideTooltip = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsVisible(false);
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const tooltipClasses = clsx(
        "fixed z-[9999] px-3 py-2 rounded-lg shadow-xl border",
        "bg-stone-800 text-white text-sm",
        "animate-in fade-in zoom-in-95 duration-100",
        position === 'top' && "-translate-x-1/2 -translate-y-full",
        position === 'bottom' && "-translate-x-1/2",
        position === 'left' && "-translate-x-full -translate-y-1/2",
        position === 'right' && "-translate-y-1/2",
        className
    );

    return (
        <>
            <div
                ref={triggerRef}
                onMouseEnter={showTooltip}
                onMouseLeave={hideTooltip}
                onFocus={showTooltip}
                onBlur={hideTooltip}
                className="inline-block"
            >
                {children}
            </div>
            {isVisible && createPortal(
                <div
                    className={tooltipClasses}
                    style={{ left: coords.x, top: coords.y }}
                    role="tooltip"
                >
                    {content}
                </div>,
                document.body
            )}
        </>
    );
};
