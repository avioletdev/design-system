import type { Meta, StoryObj } from '@storybook/react';
import { MetricBadge } from './MetricBadge';
import { StreakCounter } from './StreakCounter';
import { Clock, CheckCircle2, Car, Coffee } from 'lucide-react';

const meta: Meta = {
    title: 'Feedback/Badges',
    tags: ['autodocs'],
};

export default meta;

export const MetricBadges: StoryObj<typeof MetricBadge> = {
    render: () => (
        <div className="flex gap-4 items-center flex-wrap p-8">
            <MetricBadge icon={Clock} value="45m" variant="info" title="Session Duration" />
            <MetricBadge icon={CheckCircle2} value="Verified" variant="success" />
            <MetricBadge icon={Car} value="15m" variant="warning" title="Travel Time" />
            <MetricBadge icon={Coffee} value="5m" variant="default" title="Prep Time" />
            <MetricBadge icon={Clock} value="1h 20m" variant="minimal" />
        </div>
    ),
};

export const StreakCounters: StoryObj<typeof StreakCounter> = {
    render: () => (
        <div className="flex gap-4 items-center flex-wrap p-8">
            <StreakCounter count={3} />
            <StreakCounter count={15} isPremium />
            <StreakCounter count={100} isPremium tooltip="Master Planner! 100 day streak" />
        </div>
    ),
};
