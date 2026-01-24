import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ProductTour } from '../onboarding/ProductTour';
import { WelcomeHero } from '../layout/WelcomeHero';
import { TabSwitcher } from '../navigation/TabSwitcher';
import { WorkItemCard } from '../cards/WorkItemCard';
import { Button } from '../buttons/Button';
import { Sun, Sparkles, Book, User, Settings, Database, Calendar, Wand2 } from 'lucide-react';

const meta: Meta = {
    title: 'Views/OnboardingTour',
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;

const OnboardingTourMock = () => {
    const [isTourOpen, setIsTourOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('all');

    const steps = [
        {
            target: 'welcome-hero',
            title: 'Welcome to MindFull!',
            content: 'Let\'s take a quick tour to get you started with your new productive companion.',
            placement: 'bottom' as const
        },
        {
            target: 'tab-switcher',
            title: 'Organize Your Intentions',
            content: 'Switch between Library, Backlog, and Projects to keep your mind focused on the right level of abstraction.',
            placement: 'bottom' as const
        },
        {
            target: 'user-menu-btn',
            title: 'Your Command Center',
            content: 'Click your avatar to access profile settings, sync options, and your quest progress.',
            placement: 'bottom-right' as const,
            nextOnTargetClick: true
        },
        {
            target: 'backups-card',
            title: 'Never Lose Focus',
            content: 'Configure Cloud Sync here to backup your intentions and logs automatically.',
            placement: 'top' as const
        },
        {
            target: 'calendar-sync-btn',
            title: 'Harmonize Your Schedule',
            content: 'Connect your external iCal calendars to see your full day in one view.',
            placement: 'top' as const
        },
        {
            target: 'magic-fill-btn',
            title: 'Pure Magic',
            content: 'When ready, use Magic Fill to generate an optimal daily plan based on your energy levels.',
            placement: 'left' as const
        }
    ];

    return (
        <div className="h-screen bg-stone-50 overflow-hidden font-sans">
            <div className="max-w-5xl mx-auto p-8 space-y-8">
                {/* Header with User Info */}
                <div className="flex justify-between items-center">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-black text-stone-900">Good morning, Avery</h1>
                        <p className="text-stone-500 font-medium italic">"The secret of getting ahead is getting started."</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button variant="secondary" id="magic-fill-btn" className="rounded-2xl border-indigo-200 text-indigo-600 bg-indigo-50/50">
                            <Wand2 size={18} className="mr-2" />
                            Magic Fill
                        </Button>
                        <div 
                            id="user-menu-btn"
                            className="w-12 h-12 rounded-2xl bg-stone-200 border-2 border-white shadow-sm flex items-center justify-center text-stone-500 cursor-pointer overflow-hidden transition-transform active:scale-90"
                        >
                            <User size={24} />
                        </div>
                    </div>
                </div>

                <div id="welcome-hero">
                    <WelcomeHero 
                        title="Focus On What Matters"
                        subtitle="You have 3 high-impact tasks today. Ready to start?"
                        icon={Sun}
                        actions={[{ label: 'Start', onClick: () => {} }]}
                        isOpen={false}
                        onBackdropClick={() => setIsTourOpen(false)}
                    />
                </div>

                <div id="tab-switcher">
                    <TabSwitcher 
                        tabs={[
                            { id: 'all', label: 'Overview', icon: <Book size={16} /> },
                            { id: 'settings', label: 'System', icon: <Settings size={16} /> },
                        ]}
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div id="backups-card" className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm space-y-4">
                        <div className="flex items-center gap-3 text-stone-800">
                             <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                                <Database size={20} />
                             </div>
                             <h3 className="font-bold">Sync & Backups</h3>
                        </div>
                        <p className="text-sm text-stone-500 leading-relaxed">Keep your data safe across devices with automated cloud sync.</p>
                        <Button variant="secondary" className="w-full rounded-xl">Configure Sync</Button>
                    </div>

                    <div id="calendar-sync-btn" className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm space-y-4">
                        <div className="flex items-center gap-3 text-stone-800">
                             <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
                                <Calendar size={20} />
                             </div>
                             <h3 className="font-bold">Calendar Integration</h3>
                        </div>
                        <p className="text-sm text-stone-500 leading-relaxed">Import your existing meetings to build a holistic daily plan.</p>
                        <Button variant="secondary" className="w-full rounded-xl border-emerald-100 text-emerald-600 hover:bg-emerald-50">Add Calendar</Button>
                    </div>
                </div>

                <div className="space-y-4 pt-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-stone-400">Recent Intentions</h3>
                    <WorkItemCard 
                        title="Design System Extraction"
                        subtitle="Infrastructure"
                        statusBadge={<div className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full text-[10px] font-black uppercase">In Progress</div>}
                    />
                </div>
            </div>

            <ProductTour 
                steps={steps}
                isOpen={isTourOpen}
                onComplete={() => setIsTourOpen(false)}
                onSkip={() => setIsTourOpen(false)}
            />

            {!isTourOpen && (
                <div className="fixed bottom-8 right-8">
                    <Button 
                        variant="primary" 
                        onClick={() => setIsTourOpen(true)}
                        className="rounded-full w-14 h-14 shadow-2xl flex items-center justify-center p-0"
                    >
                        <Sparkles size={24} />
                    </Button>
                </div>
            )}
        </div>
    );
};

export const Default: StoryObj = {
    render: () => <OnboardingTourMock />,
};
