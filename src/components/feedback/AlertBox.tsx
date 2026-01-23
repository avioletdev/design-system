/**
 * AlertBox Component
 * 
 * Displays colored, icon-based alert messages.
 */

import React from 'react';
import { clsx } from 'clsx';
import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

export interface AlertBoxProps {
    variant?: AlertVariant;
    title?: string;
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
    actions?: React.ReactNode;
}

const variantConfig = {
    info: {
        container: 'bg-indigo-50 border-indigo-200 text-indigo-900',
        icon: 'text-indigo-600',
        defaultIcon: Info,
    },
    success: {
        container: 'bg-emerald-50 border-emerald-200 text-emerald-900',
        icon: 'text-emerald-600',
        defaultIcon: CheckCircle,
    },
    warning: {
        container: 'bg-amber-50 border-amber-200 text-amber-900',
        icon: 'text-amber-600',
        defaultIcon: AlertTriangle,
    },
    danger: {
        container: 'bg-red-50 border-red-200 text-red-900',
        icon: 'text-red-600',
        defaultIcon: XCircle,
    },
} as const;

export const AlertBox: React.FC<AlertBoxProps> = ({
    variant = 'info',
    title,
    children,
    className,
    icon,
    actions
}) => {
    const config = variantConfig[variant];
    const IconComponent = config.defaultIcon;

    return (
        <div
            className={clsx(
                'flex gap-3 p-4 rounded-lg border',
                config.container,
                className
            )}
            role="alert"
        >
            <div className={clsx('shrink-0 mt-0.5', config.icon)}>
                {icon || <IconComponent size={20} />}
            </div>
            
            <div className="flex-1 min-w-0">
                {title && (
                    <h4 className="text-sm font-bold mb-1">
                        {title}
                    </h4>
                )}
                <div className="text-sm">
                    {children}
                </div>
                
                {actions && (
                    <div className="flex gap-2 mt-3">
                        {actions}
                    </div>
                )}
            </div>
        </div>
    );
};

// Convenience components
export const InfoAlert: React.FC<Omit<AlertBoxProps, 'variant'>> = (props) => (
    <AlertBox variant="info" {...props} />
);

export const SuccessAlert: React.FC<Omit<AlertBoxProps, 'variant'>> = (props) => (
    <AlertBox variant="success" {...props} />
);

export const WarningAlert: React.FC<Omit<AlertBoxProps, 'variant'>> = (props) => (
    <AlertBox variant="warning" {...props} />
);

export const DangerAlert: React.FC<Omit<AlertBoxProps, 'variant'>> = (props) => (
    <AlertBox variant="danger" {...props} />
);
