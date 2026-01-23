import React, { useMemo } from 'react';
import { clsx } from 'clsx';

export interface ConnectorPoint {
    height: number;
    top: number;
    offsetX: number;
}

export interface PileConnectorPathProps {
    items: ConnectorPoint[];
    /** The reference center point for X (e.g. 200 for a 400px wide container) */
    centerX: number;
    stroke?: string;
    strokeWidth?: number;
    strokeDasharray?: string;
    className?: string;
}

/**
 * PileConnectorPath Component
 * 
 * Renders a winding cubic-bezier path that connects a stack of cards.
 * Used in pile-style layouts to show the flow between activities.
 */
export const PileConnectorPath: React.FC<PileConnectorPathProps> = ({
    items,
    centerX,
    stroke = "#e7e5e4",
    strokeWidth = 3,
    strokeDasharray = "6 6",
    className
}) => {
    const path = useMemo(() => {
        if (items.length < 2) return '';

        return items.map((item, i) => {
            const currentX = centerX + item.offsetX;
            const currentY = item.top + (item.height / 2);

            if (i === 0) {
                return `M ${currentX} ${currentY}`;
            }

            const prev = items[i - 1];
            const prevX = centerX + prev.offsetX;
            const prevY = prev.top + (prev.height / 2);

            // Control points for smooth vertical S-curve
            const controlY1 = prevY + (currentY - prevY) / 2;
            const controlY2 = currentY - (currentY - prevY) / 2;

            return `C ${prevX} ${controlY1}, ${currentX} ${controlY2}, ${currentX} ${currentY}`;
        }).join(' ');
    }, [items, centerX]);

    return (
        <svg 
            className={clsx("absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-visible", className)}
        >
            <path
                d={path}
                fill="none"
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeLinecap="round"
            />
        </svg>
    );
};
