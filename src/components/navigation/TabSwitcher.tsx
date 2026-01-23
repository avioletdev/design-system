import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export interface TabItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    count?: number;
}

export interface TabSwitcherProps {
    tabs: TabItem[];
    activeTab: string;
    onTabChange: (id: string) => void;
    className?: string;
}

/**
 * TabSwitcher Component
 * 
 * A premium tab navigation component with underline animations and counts.
 * Typically used for secondary navigation within a view.
 */
export const TabSwitcher: React.FC<TabSwitcherProps> = ({
    tabs,
    activeTab,
    onTabChange,
    className
}) => {
    return (
        <div className={clsx(
            "flex border-b border-stone-200 px-6 overflow-x-auto flex-none bg-stone-50 no-scrollbar",
            className
        )}>
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                
                return (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={clsx(
                            "px-4 py-3 text-sm font-medium border-b-2 transition-all flex items-center gap-2 relative whitespace-nowrap",
                            isActive 
                                ? "border-stone-800 text-stone-800 bg-white -mb-px rounded-t-lg shadow-sm" 
                                : "border-transparent text-stone-500 hover:text-stone-700 hover:bg-stone-100/50"
                        )}
                    >
                        {tab.icon && <span className={clsx("transition-transform", isActive && "scale-110")}>{tab.icon}</span>}
                        <span>{tab.label}</span>
                        {tab.count !== undefined && (
                            <span className={clsx(
                                "text-[10px] font-bold px-1.5 py-0.5 rounded-full transition-colors",
                                isActive ? "bg-stone-100 text-stone-600" : "bg-stone-200/50 text-stone-400"
                            )}>
                                {tab.count}
                            </span>
                        )}
                        
                        {/* Animated Underline for smoother transitions if we were using a different style, 
                            but keeping the local "folder" tab style for high-fidelity extraction. */}
                        {isActive && (
                            <motion.div 
                                layoutId="activeTab"
                                className="absolute bottom-[-2px] left-0 right-0 h-[2px] bg-stone-800"
                                initial={false}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
};
