import React from 'react';
import { Sparkles, X, Battery } from 'lucide-react';
import clsx from 'clsx';
import { BreakdownBar, type BreakdownBarItem } from '../feedback/BreakdownBar';
import { Button } from '../buttons';

export interface TimeBudgetHeaderProps {
    budget: {
        freeMinutes: number;
        fixedMinutes: number;
        mealMinutes: number;
        requiredBreaksMinutes: number;
        totalDayMinutes: number;
    };
    dateStr: string;
    onClose: () => void;
    title?: string;
    className?: string;
}

/**
 * TimeBudgetHeader Component
 * 
 * A header component that displays a time budget breakdown using BreakdownBar.
 */
export const TimeBudgetHeader: React.FC<TimeBudgetHeaderProps> = ({ 
    budget, 
    dateStr, 
    onClose,
    title = "Prepare Your Day",
    className
}) => {
    const breakdownItems: BreakdownBarItem[] = [
        {
            value: budget.fixedMinutes,
            color: 'bg-stone-300',
            label: 'FIXED',
            title: `Fixed: ${budget.fixedMinutes}m`,
            textClassName: 'text-stone-600'
        },
        {
            value: budget.mealMinutes,
            color: 'bg-amber-200',
            label: 'MEALS',
            title: `Meals: ${budget.mealMinutes}m`,
            textClassName: 'text-amber-800'
        },
        {
            value: budget.requiredBreaksMinutes,
            color: 'bg-indigo-200',
            label: 'BREAKS',
            title: `Breaks: ${budget.requiredBreaksMinutes}m`,
            textClassName: 'text-indigo-800'
        }
    ];

    return (
        <div className={clsx("p-6 border-b border-stone-100 bg-gradient-to-r from-indigo-50 to-white flex-none", className)}>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-xl font-bold text-stone-800 flex items-center gap-2">
                <Sparkles className="text-indigo-500" size={24} />
                {title}
              </h2>
              <p className="text-sm text-stone-500 mt-1">{dateStr}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="p-2 hover:bg-white/50 rounded-full">
              <X size={20} className="text-stone-400" />
            </Button>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-indigo-100 p-4 shadow-sm transition-all duration-300">
             <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Battery className="text-emerald-500" size={18} />
                    <span className="font-semibold text-stone-700">Time Budget</span>
                    <span className="text-sm font-mono text-emerald-600 font-bold">
                        {Math.floor(budget.freeMinutes / 60)}h {budget.freeMinutes % 60}m Free
                    </span>
                </div>
             </div>
             
             <BreakdownBar 
                items={breakdownItems} 
                total={budget.totalDayMinutes} 
                height="h-4"
             />

             <p className="text-xs text-stone-400 text-center mt-2">*Calculated based on your rhythm and schedule.</p>
          </div>
        </div>
    );
};
