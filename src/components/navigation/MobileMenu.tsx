import React from 'react';
import { clsx } from 'clsx';
import { Drawer } from '../layout/Drawer';

export interface MobileMenuItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
    isActive?: boolean;
    variant?: 'default' | 'danger';
}

export interface MobileMenuSection {
    title: string;
    items: MobileMenuItem[];
}

export interface MobileMenuProps {
    /** Whether the menu is open */
    isOpen: boolean;
    /** Close handler */
    onClose: () => void;
    /** Navigation and action sections */
    sections: MobileMenuSection[];
    /** Optional footer (e.g. for profile or sign out) */
    footer?: React.ReactNode;
    className?: string;
}

/**
 * MobileMenu Component
 * 
 * A full-screen mobile navigation menu that slides down from the top.
 * Specifically replicates the "burger menu" pattern found in Mind-Full apps.
 */
export const MobileMenu: React.FC<MobileMenuProps> = ({
    isOpen,
    onClose,
    sections,
    footer,
    className
}) => {
    return (
        <Drawer
            isOpen={isOpen}
            onClose={onClose}
            side="top"
            fullScreen
            className={clsx("bg-white", className)}
        >
            <div className="flex flex-col h-full p-6 pt-16">
                <div className="flex flex-col gap-8 flex-1">
                    {sections.map((section, idx) => (
                        <div key={idx} className="flex flex-col gap-2">
                            <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-2 mb-1">
                                {section.title}
                            </span>
                            <div className="flex flex-col gap-1">
                                {section.items.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => {
                                            item.onClick();
                                            onClose();
                                        }}
                                        className={clsx(
                                            "flex items-center gap-4 p-4 rounded-2xl transition-all text-sm font-bold",
                                            item.isActive
                                                ? "bg-indigo-50 text-indigo-700"
                                                : item.variant === 'danger'
                                                    ? "text-red-600 active:bg-red-50"
                                                    : "text-stone-600 active:bg-stone-50"
                                        )}
                                    >
                                        <span className={clsx(
                                            "shrink-0",
                                            item.isActive ? "text-indigo-600" : item.variant === 'danger' ? "text-red-400" : "text-stone-400"
                                        )}>
                                            {item.icon}
                                        </span>
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {footer && (
                    <div className="mt-8 border-t border-stone-100 pt-6">
                        {footer}
                    </div>
                )}
            </div>
        </Drawer>
    );
};
