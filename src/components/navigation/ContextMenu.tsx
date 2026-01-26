import React from 'react';
import { clsx } from 'clsx';

export interface ContextMenuItem {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
    shortcut?: string;
    disabled?: boolean;
    danger?: boolean;
}

export interface ContextMenuProps {
    x: number;
    y: number;
    onClose: () => void;
    items: ContextMenuItem[];
}

/**
 * ContextMenu Component
 * 
 * A floating menu that appears at specific (x, y) coordinates.
 * Includes a backdrop for click-to-close functionality and supports
 * icons, shortcuts, and danger actions.
 */
export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, onClose, items }) => {
    return (
        <>
            <div 
                className="fixed inset-0 z-40 bg-transparent" 
                onClick={onClose} 
                onContextMenu={(e) => { e.preventDefault(); onClose(); }} 
            />
            <div 
                className={clsx(
                    "fixed z-50 min-w-[180px] py-1.5 rounded-lg shadow-xl border backdrop-blur-md animate-in fade-in zoom-in-95 duration-100",
                    "bg-white/90 border-gray-200 dark:bg-gray-800/95 dark:border-gray-700"
                )}
                style={{ top: y, left: x }}
            >
                {items.map((item, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            if (!item.disabled) {
                                item.onClick();
                                onClose();
                            }
                        }}
                        disabled={item.disabled}
                        className={clsx(
                            "w-full text-left px-4 py-2 text-sm flex items-center justify-between group transition-colors",
                            item.disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-500 hover:text-white dark:hover:bg-blue-600",
                            item.danger ? "text-red-600 dark:text-red-400" : "text-gray-700 dark:text-gray-200"
                        )}
                    >
                        <span className="flex items-center gap-2">
                             {item.icon && <span className="opacity-70 group-hover:opacity-100">{item.icon}</span>}
                             {item.label}
                        </span>
                        {item.shortcut && (
                            <span className="text-xs opacity-50 group-hover:opacity-80 ml-4 font-mono">
                                {item.shortcut}
                            </span>
                        )}
                    </button>
                ))}
            </div>
        </>
    );
};
