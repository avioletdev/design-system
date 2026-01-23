import type { Meta, StoryObj } from '@storybook/react';
import { useState, useEffect } from 'react';
import { ImmersiveOverlay } from '../layout/ImmersiveOverlay';
import { ReminderBanner } from '../feedback/ReminderBanner';
import { Button } from '../buttons/Button';
import { Coffee, Check, X, Clock, Zap, Flame, Trophy } from 'lucide-react';

const meta: Meta = {
    title: 'Views/EncounterOverlays',
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;

const EncountersMock = () => {
    const [activeOverlay, setActiveOverlay] = useState<'none' | 'break' | 'quest'>('none');
    const [seconds, setSeconds] = useState(0);
    const [isReminderOpen, setIsReminderOpen] = useState(false);

    useEffect(() => {
        let interval: any;
        if (activeOverlay !== 'none') {
            interval = setInterval(() => setSeconds(s => s + 1), 1000);
        } else {
            setSeconds(0);
        }
        return () => clearInterval(interval);
    }, [activeOverlay]);

    const formatTime = (s: number) => {
        const mins = Math.floor(s / 60);
        const secs = s % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="h-screen bg-stone-100 flex flex-col items-center justify-center gap-6 p-8 font-sans">
            <div className="text-center space-y-2 mb-8">
                <h1 className="text-3xl font-black text-stone-900 tracking-tight">Immersive Encounters</h1>
                <p className="text-stone-500 font-medium">Test the full-screen take-over patterns for transitions and breaks.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md w-full">
                <Button 
                    variant="primary" 
                    className="h-32 rounded-3xl bg-emerald-600 shadow-xl shadow-emerald-100 flex flex-col items-center justify-center gap-2"
                    onClick={() => setActiveOverlay('break')}
                >
                    <Coffee size={32} />
                    <span className="font-black text-xl">Start Break</span>
                </Button>

                <Button 
                    variant="primary" 
                    className="h-32 rounded-3xl bg-violet-600 shadow-xl shadow-violet-100 flex flex-col items-center justify-center gap-2"
                    onClick={() => setActiveOverlay('quest')}
                >
                    <Zap size={32} />
                    <span className="font-black text-xl">Active Quest</span>
                </Button>
            </div>

            <div className="pt-8 w-full max-w-xs">
                <Button 
                    variant="secondary" 
                    className="w-full rounded-2xl border-stone-200"
                    onClick={() => setIsReminderOpen(!isReminderOpen)}
                >
                    {isReminderOpen ? 'Hide Reminder' : 'Show Reminder Banner'}
                </Button>
            </div>

            <ImmersiveOverlay 
                isOpen={activeOverlay === 'break'}
                title="Time to Unwind"
                subtitle="Go stretch and grab some water."
                icon={<Coffee size={64} className="text-emerald-100" />}
                timer={formatTime(seconds)}
                themeColor="emerald"
                primaryAction={{
                    label: "I'm Back",
                    onClick: () => setActiveOverlay('none'),
                    icon: <Check size={24} />
                }}
                secondaryAction={{
                    label: "Skip",
                    onClick: () => setActiveOverlay('none'),
                    icon: <X size={20} />
                }}
            />

            <ImmersiveOverlay 
                isOpen={activeOverlay === 'quest'}
                title="Design System Hero"
                subtitle="Extra 2 components for a multiplier bonus!"
                icon={<Trophy size={64} className="text-fuchsia-100" />}
                timer={formatTime(seconds)}
                themeColor="violet"
                primaryAction={{
                    label: "Complete Quest",
                    onClick: () => setActiveOverlay('none'),
                    icon: <Trophy size={24} />
                }}
                secondaryAction={{
                    label: "Give Up",
                    onClick: () => setActiveOverlay('none'),
                    icon: <X size={20} />
                }}
            >
                <div className="mt-8 flex items-center justify-center gap-2 text-yellow-300 font-black tracking-widest uppercase text-sm">
                    <Flame size={18} />
                    <span>Reward: +250 XP</span>
                </div>
            </ImmersiveOverlay>

            <ReminderBanner 
                isOpen={isReminderOpen}
                message="Wind Down in 5 minutes"
                subtitle="Starting: Evening Reflection"
                icon={<Clock size={18} />}
                variant="warning"
                action={
                    <button 
                        onClick={() => setIsReminderOpen(false)}
                        className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <X size={16} />
                    </button>
                }
            />
        </div>
    );
};

export const Default: StoryObj = {
    render: () => <EncountersMock />,
};
