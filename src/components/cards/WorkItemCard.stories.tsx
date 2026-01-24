import type { Meta, StoryObj } from '@storybook/react';
import { WorkItemCard } from './WorkItemCard';
import { Chip } from '../feedback/Chip';
import { MetricBadge } from '../feedback/MetricBadge';
import { Clock, CheckCircle2, Archive, Trash2, Target } from 'lucide-react';
import { Button } from '../buttons/Button';

const meta: Meta<typeof WorkItemCard> = {
    title: 'Cards/WorkItemCard',
    component: WorkItemCard,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
    },
};

export default meta;
type Story = StoryObj<typeof WorkItemCard>;

const ReadingActions = (
    <>
        <Button variant="ghost" size="icon" className="text-green-600 hover:bg-green-50"><CheckCircle2 size={18} /></Button>
        <Button variant="ghost" size="icon" className="text-stone-400 hover:text-indigo-500 hover:bg-indigo-50"><Archive size={18} /></Button>
        <Button variant="ghost" size="icon" className="text-stone-400 hover:text-red-500 hover:bg-red-50"><Trash2 size={18} /></Button>
    </>
);

const BacklogActions = (
    <Button variant="ghost" size="icon" className="text-stone-400 hover:text-indigo-600"><Target size={14} /></Button>
);

export const ReadingVariant: Story = {
    args: {
        variant: 'reading',
        title: "The Case for Agentic Workflows",
        subtitle: "Andrew Ng, DeepLearning.AI",
        statusBadge: <Chip variant="primary">Reading</Chip>,
        metricBadge: <MetricBadge value="15m" icon={Clock} iconSize={12} />,
        projectElement: (
            <Chip variant="default" dotColor="#6366f1" className="text-indigo-600 bg-indigo-50 border-indigo-100">
                Mind-Full
            </Chip>
        ),
        actions: ReadingActions
    }
};

export const BacklogVariant: Story = {
    args: {
        variant: 'backlog',
        title: "Implement vector search for resource indexing",
        subtitle: "Necessary for finding related papers quickly in the large library.",
        metricBadge: (
            <div className="flex gap-2 text-[10px] uppercase font-bold text-stone-400">
                <span>Diff: 3</span>
                <span>Enjoy: 5</span>
            </div>
        ),
        actions: BacklogActions,
        className: "max-w-sm"
    }
};

export const Archived: Story = {
    args: {
        ...ReadingVariant.args,
        isArchived: true,
        statusBadge: <Chip variant="default">Archived</Chip>
    }
};

export const Completed: Story = {
    args: {
        ...ReadingVariant.args,
        isCompleted: true,
        statusBadge: <Chip variant="success">Completed</Chip>
    }
};

export const Compact: Story = {
    args: {
        variant: 'compact',
        title: "Morning Routine",
        subtitle: "Will be hidden in compact mode",
        metricBadge: <MetricBadge value="30m" icon={Clock} iconSize={12} />,
        className: "max-w-xs"
    }
};
