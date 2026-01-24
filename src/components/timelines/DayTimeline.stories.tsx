import type { Meta, StoryObj } from '@storybook/react';
import { DayTimeline } from './DayTimeline';
import { WorkItemCard } from '../cards/WorkItemCard';
import { Chip } from '../feedback/Chip';
import { Clock } from 'lucide-react';

const meta: Meta<typeof DayTimeline> = {
    title: 'Timelines/DayTimeline',
    component: DayTimeline,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;
type Story = StoryObj<typeof DayTimeline>;

const sampleEvents = [
    {
        id: '1',
        top: 480, // 8 am
        height: 90, // 1 hour
        left: 0,
        width: 100,
        children: (
            <WorkItemCard 
                variant="compact" 
                title="Deep Work: Design System" 
                statusBadge={<Chip variant="primary">Work</Chip>}
                className="h-full"
            />
        )
    },
    {
        id: '2',
        top: 600, // 10 am
        height: 120, // 1.5 hours (approx) - wait 90px/hr * 1.5 = 135px actually
        left: 0,
        width: 50,
        children: (
            <div className="h-full bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex flex-col justify-between">
                <div className="font-black text-xs text-emerald-800">Reading Paper</div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                    <Clock size={10} /> 90m
                </div>
            </div>
        )
    },
    {
        id: '3',
        top: 660, // 11 am (overlaps with 2)
        height: 60, // 40 mins
        left: 55,
        width: 40,
        children: (
            <div className="h-full bg-amber-50 border border-amber-200 rounded-xl p-3">
                <div className="font-black text-[10px] text-amber-800">Quick Sync</div>
            </div>
        )
    }
];

export const Default: Story = {
    args: {
        date: new Date(),
        events: sampleEvents,
        nowOffset: 540, // 9 am
        startHour: 6,
        totalHours: 18,
        initialScrollHour: 8,
    }
};

export const FullDay: Story = {
    args: {
        ...Default.args,
        startHour: 0,
        totalHours: 24,
    }
};
