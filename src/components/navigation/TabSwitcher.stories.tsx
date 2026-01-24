import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TabSwitcher } from './TabSwitcher';
import { Book, Archive, Plus } from 'lucide-react';

const meta: Meta<typeof TabSwitcher> = {
    title: 'Navigation/TabSwitcher',
    component: TabSwitcher,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered',
    },
};

export default meta;
type Story = StoryObj<typeof TabSwitcher>;

const Wrapper = (args: any) => {
    const [activeTab, setActiveTab] = useState(args.activeTab);
    return <TabSwitcher {...args} activeTab={activeTab} onTabChange={setActiveTab} />;
};

export const Default: Story = {
    render: (args) => <Wrapper {...args} />,
    args: {
        tabs: [
            { id: 'all', label: 'All Items', icon: <Book size={16} />, count: 12 },
            { id: 'archived', label: 'Archived', icon: <Archive size={16} />, count: 5 },
            { id: 'add', label: 'Add New', icon: <Plus size={16} /> },
        ],
        activeTab: 'all',
    }
};
