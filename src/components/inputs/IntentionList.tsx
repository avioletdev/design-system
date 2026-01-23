import React from 'react';
import { clsx } from 'clsx';
import { Bell, CheckSquare } from 'lucide-react';

export interface IntentionItem {
    id: string;
    text: string;
    actionType: 'reminder' | 'task';
}

export interface IntentionListProps {
    intentions: IntentionItem[];
    onUpdate: (id: string, updates: Partial<IntentionItem>) => void;
    title?: string;
    description?: string;
    maxItems?: number;
    className?: string;
}

/**
 * IntentionList Component
 * 
 * A specialized input group for defining core daily priorities.
 * Each item has a text input and a toggle between "Reminder" and "Task" modes.
 */
export const IntentionList: React.FC<IntentionListProps> = ({
    intentions,
    onUpdate,
    title = "Daily Intentions",
    description = "What are the most important things to focus on today?",
    maxItems = 3,
    className
}) => {
    return (
        <div className={clsx("space-y-4", className)}>
            {(title || description) && (
                <div className="space-y-1">
                    {title && <h3 className="text-sm font-bold text-stone-700 uppercase tracking-wider">{title}</h3>}
                    {description && <p className="text-sm text-stone-500">{description}</p>}
                </div>
            )}

            <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100">
                <div className="grid grid-cols-[auto_1fr_auto] gap-x-3 gap-y-4 items-center">
                    {intentions.slice(0, maxItems).map((item, idx) => (
                        <React.Fragment key={item.id}>
                            <span className="flex-none w-6 h-6 rounded-full bg-white border border-indigo-200 text-indigo-400 flex items-center justify-center text-xs font-bold shadow-sm">
                                {idx + 1}
                            </span>
                            <input 
                                type="text"
                                className="w-full bg-white border border-indigo-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none placeholder:text-stone-300 transition-all shadow-sm"
                                placeholder={idx === 0 ? "Main focus..." : "Secondary priority..."}
                                value={item.text}
                                onChange={(e) => onUpdate(item.id, { text: e.target.value })}
                            />
                            <div className="flex justify-center">
                                <button
                                    onClick={() => onUpdate(item.id, { 
                                        actionType: item.actionType === 'reminder' ? 'task' : 'reminder' 
                                    })}
                                    className={clsx(
                                        "relative flex items-center h-9 rounded-xl border transition-all duration-200 px-1 gap-1 bg-white shadow-sm hover:border-indigo-300",
                                        item.actionType === 'task' ? 'border-indigo-200' : 'border-stone-200'
                                    )}
                                    title={item.actionType === 'task' ? "Convert to Reminder" : "Convert to Task"}
                                >
                                    {/* Reminder Side */}
                                    <div className={clsx(
                                        "p-1.5 rounded-lg transition-colors",
                                        item.actionType === 'reminder' ? 'bg-indigo-100 text-indigo-600' : 'text-stone-300'
                                    )}>
                                        <Bell size={14} />
                                    </div>
                                    
                                    {/* Separator */}
                                    <div className="w-px h-4 bg-stone-100" />
                                    
                                    {/* Task Side */}
                                    <div className={clsx(
                                        "p-1.5 rounded-lg transition-colors",
                                        item.actionType === 'task' ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200' : 'text-stone-300'
                                    )}>
                                        <CheckSquare size={14} />
                                    </div>
                                </button>
                            </div>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};
