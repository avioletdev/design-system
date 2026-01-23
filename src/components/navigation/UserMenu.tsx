/**
 * UserMenu Component
 * 
 * A dropdown menu for user actions. Accepts user data and actions as props.
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export interface UserMenuAction {
    id: string;
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
    variant?: 'default' | 'danger';
}

export interface UserMenuProps {
    /** User display name */
    name: string;
    /** User email or subtitle */
    email?: string;
    /** Avatar URL (falls back to initials) */
    avatarUrl?: string;
    /** Menu action items */
    actions: UserMenuAction[];
    /** Optional stats to display */
    stats?: React.ReactNode;
    className?: string;
}

export const UserMenu: React.FC<UserMenuProps> = ({
    name,
    email,
    avatarUrl,
    actions,
    stats,
    className,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Get initials for avatar fallback
    const initials = name
        .split(' ')
        .map(n => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={menuRef} className={clsx('relative', className)}>
            {/* Trigger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 p-1 rounded-full hover:bg-stone-100 transition-colors"
            >
                {avatarUrl ? (
                    <img
                        src={avatarUrl}
                        alt={name}
                        className="w-8 h-8 rounded-full object-cover"
                    />
                ) : (
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                        {initials}
                    </div>
                )}
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-200 overflow-hidden z-50"
                    >
                        {/* User Info */}
                        <div className="p-4 bg-gradient-to-br from-indigo-50 to-white border-b border-stone-100">
                            <p className="font-bold text-stone-900">{name}</p>
                            {email && <p className="text-xs text-stone-500">{email}</p>}
                        </div>

                        {/* Stats */}
                        {stats && (
                            <div className="p-3 border-b border-stone-100">
                                {stats}
                            </div>
                        )}

                        {/* Actions */}
                        <div className="p-2">
                            {actions.map((action) => (
                                <button
                                    key={action.id}
                                    onClick={() => {
                                        action.onClick();
                                        setIsOpen(false);
                                    }}
                                    className={clsx(
                                        'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm',
                                        action.variant === 'danger'
                                            ? 'text-red-600 hover:bg-red-50'
                                            : 'text-stone-700 hover:bg-stone-100'
                                    )}
                                >
                                    {action.icon}
                                    <span className="font-medium">{action.label}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
