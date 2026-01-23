/**
 * NavBar Component
 * 
 * A horizontal navigation bar that accepts items as props.
 */

import React from 'react';
import { clsx } from 'clsx';

export interface NavItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    href?: string;
}

export interface NavBarProps {
    items: NavItem[];
    activeId?: string;
    onNavigate: (item: NavItem) => void;
    className?: string;
    orientation?: 'horizontal' | 'vertical';
}

export const NavBar: React.FC<NavBarProps> = ({
    items,
    activeId,
    onNavigate,
    className,
    orientation = 'horizontal',
}) => (
    <nav className={clsx(
        'flex gap-1',
        orientation === 'vertical' && 'flex-col',
        className
    )}>
        {items.map((item) => (
            <button
                key={item.id}
                onClick={() => onNavigate(item)}
                className={clsx(
                    'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors',
                    activeId === item.id
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'text-stone-600 hover:bg-stone-100'
                )}
            >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
            </button>
        ))}
    </nav>
);
