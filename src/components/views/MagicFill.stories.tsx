import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { WizardLayout } from '../layout/WizardLayout';
import { IntentionList, type IntentionItem } from '../inputs/IntentionList';
import { SchedulePreview } from '../timelines/SchedulePreview';
import { Sparkles, Utensils, Moon, Sun, Coffee, Brain } from 'lucide-react';
import { StatCard } from '../feedback/StatCard';
import { ProgressBar } from '../feedback/ProgressBar';

const meta: Meta = {
    title: 'Views/MagicFill',
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;

const MagicFillMock = () => {
    const [step, setStep] = useState(1);
    const [isOpen, setIsOpen] = useState(true);
    const [intentions, setIntentions] = useState<IntentionItem[]>([
        { id: '1', text: 'Finish design system extraction', actionType: 'task' },
        { id: '2', text: 'Write documentation', actionType: 'task' },
        { id: '3', text: 'Review feedback', actionType: 'reminder' },
    ]);

    const handleUpdateIntention = (id: string, updates: Partial<IntentionItem>) => {
        setIntentions(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i));
    };

    const previewEvents = [
        { id: 'e1', label: 'Morning Routine', time: '08:00 AM', icon: <Coffee size={14} /> },
        { id: 'e2', label: 'Deep Work: Design System', time: '09:00 AM', icon: <Brain size={14} />, variant: 'highlight' as const },
        { id: 'e3', label: 'Lunch Break', time: '12:00 PM', icon: <Utensils size={14} /> },
        { id: 'e4', label: 'Documentation Sprint', time: '01:30 PM', icon: <Sparkles size={14} /> },
        { id: 'e5', label: 'Wind Down', time: '09:30 PM', icon: <Moon size={14} /> },
    ];

    const header = (
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="relative z-10 flex justify-between items-end">
                <div>
                    <div className="flex items-center gap-2 text-indigo-200 mb-2">
                        <Sparkles size={18} />
                        <span className="text-xs font-bold uppercase tracking-widest">Magic Fill</span>
                    </div>
                    <h2 className="text-3xl font-black tracking-tight">Plan Your Day</h2>
                    <p className="text-indigo-100/80 text-sm mt-1 font-medium">Monday, Jan 26</p>
                </div>
                <div className="text-right">
                    <div className="text-[10px] font-black uppercase tracking-widest text-indigo-200 mb-1">Time Budget</div>
                    <div className="text-2xl font-black">6h 30m</div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="h-screen bg-stone-100 flex items-center justify-center p-8">
            <button 
                onClick={() => setIsOpen(true)}
                className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-200 hover:scale-105 transition-transform"
            >
                Launch Magic Fill
            </button>

            <WizardLayout
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                currentStep={step}
                totalSteps={2}
                header={header}
                nextLabel={step === 1 ? "Preview Day" : "Start My Day"}
                nextIcon={step === 2 ? <Sparkles size={16} /> : undefined}
                onNext={() => {
                    if (step === 1) setStep(2);
                    else setIsOpen(false);
                }}
                onBack={step === 2 ? () => setStep(1) : undefined}
            >
                {step === 1 ? (
                    <div className="space-y-8 py-2">
                        <div className="grid grid-cols-2 gap-4">
                            <StatCard value="8:00 AM" label="Wake Up" variant="info" icon={<Sun size={16} />} />
                            <StatCard value="10:30 PM" label="Sleep" variant="primary" icon={<Moon size={16} />} />
                        </div>
                        
                        <IntentionList 
                            intentions={intentions}
                            onUpdate={handleUpdateIntention}
                        />

                        <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3">
                            <div className="shrink-0 text-amber-500 mt-1">
                                <Sparkles size={20} />
                            </div>
                            <div className="space-y-1">
                                <h4 className="text-sm font-bold text-amber-900">Pro Tip</h4>
                                <p className="text-sm text-amber-800/70">Setting clear intentions helps the algorithm prioritize your deep work sessions during your peak energy hours.</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="py-2">
                        <SchedulePreview 
                            events={previewEvents}
                        />
                        <div className="mt-8 space-y-4">
                            <h4 className="text-xs font-black uppercase tracking-widest text-stone-400">Context Summary</h4>
                            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4">
                                <ProgressBar value={75} label="Daily Capacity" secondaryLabel="75%" className="mb-4" />
                                <div className="flex justify-between text-xs font-bold text-stone-500 uppercase tracking-wider">
                                    <span>3 Tasks Scheduled</span>
                                    <span>2 Relax Sessions</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </WizardLayout>
        </div>
    );
};

export const Default: StoryObj = {
    render: () => <MagicFillMock />,
};
