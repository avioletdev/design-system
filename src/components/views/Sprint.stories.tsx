import type { Meta, StoryObj } from '@storybook/react';
import { StatCard } from '../feedback/StatCard';
import { ProgressBar } from '../feedback/ProgressBar';
import { Target, Calendar, CheckCircle2, TrendingUp } from 'lucide-react';
import { Button } from '../buttons/Button';

const meta: Meta = {
    title: 'Views/Sprint',
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;

const SprintViewMock = () => {
    const progress = 65;
    const daysLeft = 4;

    const goals = [
        { id: 1, text: 'Complete vector search implementation', isMet: true },
        { id: 2, text: 'Fix 10 critical bugs in dashboard', isMet: false },
        { id: 3, text: 'Improve design system documentation', isMet: false },
    ];

    return (
        <div className="h-screen flex flex-col bg-stone-50 overflow-hidden font-sans p-6 gap-6">
            {/* Header Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 w-full max-w-5xl mx-auto">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <div className="flex items-center gap-2 text-indigo-600 mb-1">
                            <Target size={20} />
                            <span className="font-bold text-xs uppercase tracking-wider">Current Sprint</span>
                        </div>
                        <h1 className="text-3xl font-black text-stone-900 leading-tight">Project: Mind-Full Alpha</h1>
                        <div className="flex items-center gap-4 text-stone-500 text-sm mt-2">
                            <span className="flex items-center gap-1 font-medium">
                                <Calendar size={14} />
                                Jan 20 - Jan 27
                            </span>
                            <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                                {daysLeft} days left
                            </span>
                        </div>
                    </div>
                    <Button variant="secondary" size="md">End Sprint</Button>
                </div>

                <ProgressBar 
                    value={progress} 
                    label="Progress" 
                    secondaryLabel={`${progress}%`} 
                    barClassName="bg-indigo-500"
                    size="lg"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 overflow-hidden w-full max-w-5xl mx-auto">
                {/* Goals Column */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 flex flex-col min-h-0">
                    <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-stone-800">
                        <CheckCircle2 size={20} className="text-emerald-500" />
                        Sprint Goals
                    </h2>
                    <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                        {goals.map(goal => (
                            <div key={goal.id} className="flex items-start gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-100 transition-colors hover:border-indigo-100">
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 transition-colors ${
                                    goal.isMet ? "bg-emerald-500 border-emerald-500" : "border-stone-300"
                                }`}>
                                    {goal.isMet && <CheckCircle2 size={12} className="text-white" />}
                                </div>
                                <span className={`text-sm font-medium ${goal.isMet ? "line-through text-stone-400" : "text-stone-700"}`}>
                                    {goal.text}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Metrics */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 flex flex-col min-h-0">
                    <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-stone-800">
                        <TrendingUp size={20} className="text-blue-500" />
                        Velocity
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <StatCard variant="primary" value={42} label="Points Done" />
                        <StatCard value={64} label="Total Points" />
                        <StatCard variant="success" value={18} label="Tasks Done" />
                        <StatCard value={25} label="Total Tasks" />
                    </div>
                    
                    <div className="mt-8 pt-8 border-t border-stone-100 flex-1 flex flex-col justify-center text-center">
                        <div className="text-stone-400 text-xs font-bold uppercase tracking-widest mb-4">Focus distribution</div>
                        <div className="flex justify-center gap-8">
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full border-4 border-indigo-500 flex items-center justify-center text-xs font-black text-indigo-700">70%</div>
                                <div className="text-[10px] font-bold text-stone-400 mt-2 uppercase">Core</div>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center text-xs font-black text-emerald-700">20%</div>
                                <div className="text-[10px] font-bold text-stone-400 mt-2 uppercase">Study</div>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full border-4 border-amber-500 flex items-center justify-center text-xs font-black text-amber-700">10%</div>
                                <div className="text-[10px] font-bold text-stone-400 mt-2 uppercase">Maint</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const Default: StoryObj = {
    render: () => <SprintViewMock />,
};
