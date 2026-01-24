import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TabSwitcher } from '../navigation/TabSwitcher';
import { WorkItemCard } from '../cards/WorkItemCard';
import { Chip } from '../feedback/Chip';
import { MetricBadge } from '../feedback/MetricBadge';
import { Button } from '../buttons/Button';
import { Input } from '../inputs/Input';
import { Book, Plus, Clock, Sparkles, ArrowRight, CheckCircle2, Archive, Trash2 } from 'lucide-react';

const meta: Meta = {
    title: 'Views/Library',
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;

const LibraryViewMock = () => {
    const [activeTab, setActiveTab] = useState('list');
    const [newItemTitle, setNewItemTitle] = useState('');

    const items = [
        { 
            id: '1', 
            title: 'The Case for Agentic Workflows', 
            author: 'Andrew Ng', 
            duration: '15m', 
            subStatus: 'reading',
            project: 'Personal'
        },
        { 
            id: '2', 
            title: 'Reflections on Trusting Trust', 
            author: 'Ken Thompson', 
            duration: '10m', 
            subStatus: 'unread',
            project: 'CS Classics'
        },
        { 
            id: '3', 
            title: 'Attention Is All You Need', 
            author: 'Vaswani et al.', 
            duration: '45m', 
            subStatus: 'completed',
            project: 'Deep Learning'
        }
    ];

    return (
        <div className="h-screen flex flex-col bg-white overflow-hidden font-sans">
            {/* Header */}
            <div className="bg-gradient-to-r from-stone-50 to-white p-6 flex justify-between items-center border-b border-stone-200 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm text-stone-600">
                        <Book size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-stone-800">Library</h2>
                        <p className="text-sm text-stone-500">Your collection of papers and articles</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-5xl mx-auto w-full">
                {/* Smart Suggest Card */}
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 space-y-4">
                    <div className="flex items-center gap-2 text-indigo-800 font-bold mb-2">
                        <Sparkles size={18} />
                        <span>Smart Suggest</span>
                    </div>
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-indigo-100">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="font-black text-lg leading-tight text-stone-800">Building LLM-Powered Agents</h3>
                            <Chip variant="primary">20m</Chip>
                        </div>
                        <p className="text-sm text-stone-500 mb-4 font-medium">Lilian Weng (OpenAI)</p>
                        <div className="flex gap-2">
                            <Button variant="primary" className="flex-1 bg-indigo-600 shadow-md shadow-indigo-100">Start Reading</Button>
                            <Button variant="secondary">Skip</Button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <TabSwitcher 
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    tabs={[
                        { id: 'list', label: 'Collection', icon: <Book size={16} />, count: 12 },
                        { id: 'archived', label: 'Archive', icon: <Archive size={16} />, count: 4 },
                        { id: 'add', label: 'Add New', icon: <Plus size={16} /> },
                    ]}
                    className="rounded-xl border border-stone-200 shadow-sm"
                />

                {/* Quick Add */}
                <div className="flex items-center gap-2">
                    <Input 
                        placeholder="Add a new book or article..." 
                        value={newItemTitle}
                        onChange={(e) => setNewItemTitle(e.target.value)}
                        className="flex-1"
                    />
                    <Button variant="primary" size="icon" className="rounded-xl shrink-0"><Plus size={20} /></Button>
                </div>

                {/* List */}
                <div className="space-y-4">
                    {items.map(item => (
                        <WorkItemCard 
                            key={item.id}
                            variant="reading"
                            title={item.title}
                            subtitle={item.author}
                            isCompleted={item.subStatus === 'completed'}
                            statusBadge={<Chip variant={item.subStatus === 'completed' ? 'success' : 'primary'}>{item.subStatus}</Chip>}
                            metricBadge={<MetricBadge value={item.duration} icon={Clock} />}
                            projectElement={<Chip variant="default" dotColor="#6366f1">{item.project}</Chip>}
                            actions={
                                <>
                                    <Button variant="ghost" size="icon" className="text-green-600 hover:bg-green-50"><CheckCircle2 size={18} /></Button>
                                    <Button variant="ghost" size="icon" className="text-stone-400 hover:text-indigo-500 hover:bg-indigo-50"><Archive size={18} /></Button>
                                    <Button variant="ghost" size="icon" className="text-stone-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={18} /></Button>
                                    <ArrowRight size={18} className="text-indigo-600 ml-2" />
                                </>
                            }
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export const Default: StoryObj = {
    render: () => <LibraryViewMock />,
};
