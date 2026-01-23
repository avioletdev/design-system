import type { Meta, StoryObj } from '@storybook/react';
import { QuickAddButton } from './QuickAddButton';
import { Car, Dumbbell, Book } from 'lucide-react';

const meta: Meta<typeof QuickAddButton> = {
    title: 'Buttons/QuickAddButton',
    component: QuickAddButton,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof QuickAddButton>;

export const Default: Story = {
    args: {
        emoji: '☕',
        label: 'Coffee Break',
        metric: 15,
        onClick: () => console.log('Quick add coffee'),
    },
};

export const WithIcon: Story = {
    args: {
        icon: <Car size={16} />,
        label: 'Commute',
        metric: '30m',
        onClick: () => console.log('Quick add commute'),
    },
};

export const Group: Story = {
    render: () => (
        <div className="flex gap-2 flex-wrap p-4 bg-stone-50 rounded-xl">
            <QuickAddButton emoji="🍳" label="Breakfast" metric={30} onClick={() => {}} />
            <QuickAddButton icon={<Dumbbell size={16} />} label="Gym" metric={60} onClick={() => {}} />
            <QuickAddButton icon={<Book size={16} />} label="Reading" metric={20} onClick={() => {}} />
            <QuickAddButton emoji="🚿" label="Shower" metric={15} onClick={() => {}} />
        </div>
    ),
};
