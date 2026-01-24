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
    /** Optional secondary info in trigger (e.g. "Lvl 5") */
    subInfo?: string;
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
    subInfo,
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
        <div ref={menuRef} className={clsx('relative w-fit h-fit', className)}>
            {/* Trigger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-3 rounded-full hover:bg-stone-50 p-1 pr-4 transition-colors outline-none focus:ring-2 focus:ring-indigo-100 group border border-transparent hover:border-stone-200"
            >
                <div className="relative">
                    {avatarUrl ? (
                        <div className="w-9 h-9 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                            <img
                                src={avatarUrl}
                                alt={name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ) : (
                        <div className="w-9 h-9 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center overflow-hidden text-indigo-600 shadow-sm group-hover:scale-105 transition-transform text-xs font-bold">
                            {initials}
                        </div>
                    )}
                </div>

                <div className="flex flex-col items-start">
                    <span className="text-xs font-bold text-stone-700 leading-tight">
                        {subInfo || name.split(' ')[0]}
                    </span>
                    {subInfo && (
                        <span className="text-[10px] font-medium text-stone-400 leading-tight">
                            {name.split(' ')[0]}
                        </span>
                    )}
                </div>
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-50 px-1 py-1"
                    >
                        {/* User Info */}
                        <div className="p-4 bg-gradient-to-br from-indigo-50 to-white border-b border-stone-100">
                            <p className="font-bold text-stone-900 leading-tight">{name}</p>
                            {email && <p className="text-xs text-stone-500 mt-1 font-medium">{email}</p>}
                        </div>

                        {/* Stats */}
                        {stats && (
                            <div className="p-4 border-b border-stone-100">
                                {stats}
                            </div>
                        )}

                        {/* Actions */}
                        <div className="p-2 pt-2 space-y-1">
                            {actions.map((action) => (
                                <button
                                    key={action.id}
                                    onClick={() => {
                                        action.onClick();
                                        setIsOpen(false);
                                    }}
                                    className={clsx(
                                        'w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all text-sm font-bold',
                                        action.variant === 'danger'
                                            ? 'text-red-600 hover:bg-red-50'
                                            : 'text-stone-700 hover:bg-stone-50'
                                    )}
                                >
                                    <span className={clsx(
                                        "p-2.5 rounded-xl transition-colors shrink-0",
                                        action.variant === 'danger' ? "bg-red-100/50 text-red-500" : "bg-stone-100 text-stone-400"
                                    )}>
                                        {action.icon}
                                    </span>
                                    <span>{action.label}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
