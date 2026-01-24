import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { WorkItemCard } from '../cards/WorkItemCard';
import { Button } from '../buttons/Button';
import { Input } from '../inputs/Input';
import { Layers, Plus, Target } from 'lucide-react';

const meta: Meta = {
    title: 'Views/Backlog',
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;

const BacklogViewMock = () => {
    const [quickAddTitle, setQuickAddTitle] = useState('');

    const sections = [
        { 
            id: 'work', 
            label: 'Work & Missions', 
            color: 'bg-indigo-50 text-indigo-700 border-indigo-100',
            items: [
                { id: 1, title: 'Implement vector search for context', diff: 3, enjoy: 5 },
                { id: 2, title: 'Fix CSS hydration issues in dashboard', diff: 2, enjoy: 2 },
            ]
        },
        { 
            id: 'study', 
            label: 'Study & Research', 
            color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
            items: [
                { id: 3, title: 'Read "The Case for Agentic Workflows"', diff: 1, enjoy: 5 },
                { id: 4, title: 'Watch transformer architecture deep dive', diff: 2, enjoy: 4 },
            ]
        },
        { 
            id: 'maintenance', 
            label: 'Maintenance & Chores', 
            color: 'bg-amber-50 text-amber-700 border-amber-100',
            items: [
                { id: 5, title: 'Update documentation for design system', diff: 1, enjoy: 3 },
            ]
        }
    ];

    return (
        <div className="h-screen flex flex-col bg-stone-50 overflow-hidden font-sans">
            {/* Header */}
            <div className="p-6 border-b border-stone-200 bg-white flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                        <Layers size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-stone-900">Backlog</h1>
                        <p className="text-stone-500 text-xs font-medium uppercase tracking-wider">The Value Menu</p>
                    </div>
                </div>
            </div>

            {/* Quick Add */}
            <div className="p-6 pb-2 shrink-0 max-w-5xl mx-auto w-full">
                <div className="flex gap-2">
                    <select className="px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none">
                        <option>Work</option>
                        <option>Study</option>
                        <option>Chores</option>
                    </select>
                    <Input 
                        placeholder="Add a new idea..." 
                        value={quickAddTitle}
                        onChange={(e) => setQuickAddTitle(e.target.value)}
                        variant="minimal"
                        className="flex-1"
                    />
                    <Button variant="primary" size="icon" className="rounded-xl shrink-0">
                        <Plus size={20} />
                    </Button>
                </div>
            </div>

            {/* Domains Grid */}
            <div className="flex-1 overflow-y-auto p-6 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sections.map(section => (
                        <div key={section.id} className="flex flex-col gap-3">
                            <div className={`flex items-center justify-between px-3 py-2 rounded-lg border ${section.color}`}>
                                <span className="font-bold text-xs uppercase tracking-widest">{section.label}</span>
                                <span className="bg-white/50 px-2 py-0.5 rounded-md text-[10px] font-black">
                                    {section.items.length}
                                </span>
                            </div>
                            
                            <div className="flex flex-col gap-2">
                                {section.items.map(item => (
                                    <WorkItemCard
                                        key={item.id}
                                        variant="backlog"
                                        title={item.title}
                                        metricBadge={
                                            <div className="flex gap-2 text-[10px] uppercase font-bold text-stone-400">
                                                <span>D: {item.diff}</span>
                                                <span>E: {item.enjoy}</span>
                                            </div>
                                        }
                                        actions={
                                            <Button variant="ghost" size="icon" className="text-stone-400 hover:text-indigo-600">
                                                <Target size={14} />
                                            </Button>
                                        }
                                    />
                                ))}
                                {section.items.length === 0 && (
                                    <div className="p-4 border-2 border-dashed border-stone-100 rounded-xl text-center text-stone-300 text-xs">
                                        No ideas yet
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const Default: StoryObj = {
    render: () => <BacklogViewMock />,
};
