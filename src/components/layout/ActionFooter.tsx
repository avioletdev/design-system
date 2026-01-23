/**
 * ActionFooter Component
 * 
 * A responsive footer for actions, with mobile stacking support.
 */

import React from 'react';
import { clsx } from 'clsx';

export interface ActionFooterProps {
    /** Primary actions (right side on desktop) */
    primaryActions?: React.ReactNode;
    /** Secondary/danger actions (left side on desktop) */
    secondaryActions?: React.ReactNode;
    className?: string;
}

export const ActionFooter: React.FC<ActionFooterProps> = ({
    primaryActions,
    secondaryActions,
    className
}) => (
    <div className={clsx('p-6 md:px-8 border-t border-stone-100 bg-white', className)}>
        {/* Mobile Layout: Stack actions */}
        <div className="flex flex-col gap-6 md:hidden">
            {primaryActions && (
                <div className="flex gap-4">
                    {primaryActions}
                </div>
            )}
            {secondaryActions && (
                <div className="flex justify-center">
                    {secondaryActions}
                </div>
            )}
        </div>

        {/* Desktop Layout: Horizontal */}
        <div className="hidden md:flex justify-between items-center">
            <div>{secondaryActions}</div>
            <div className='flex gap-2'>
                {primaryActions}
            </div>
        </div>
    </div>
);
