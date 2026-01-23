import type { Meta, StoryObj } from '@storybook/react';
import { UserMenu } from './UserMenu';
import { Settings, LogOut, Heart } from 'lucide-react';

const meta: Meta<typeof UserMenu> = {
  title: 'Navigation/UserMenu',
  component: UserMenu,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="p-12 h-96 flex justify-end items-start bg-stone-50">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

const actions = [
  { id: 'settings', label: 'Settings', icon: <Settings size={18} />, onClick: () => console.log('Settings clicked') },
  { id: 'logout', label: 'Sign Out', icon: <LogOut size={18} />, onClick: () => console.log('Logout clicked'), variant: 'danger' as const },
];

export const Default: Story = {
  args: {
    name: 'Avery',
    email: 'avery@example.com',
    actions: actions,
  },
};

export const Premium: Story = {
  args: {
    name: 'Avery',
    email: 'Premium Member',
    subInfo: 'Lvl 12',
    actions: actions,
    stats: (
      <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs p-1">
        <Heart size={14} fill="currentColor" />
        <span>420 Energy</span>
      </div>
    ),
  },
};
