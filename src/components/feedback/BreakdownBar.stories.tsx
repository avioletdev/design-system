import type { Meta, StoryObj } from '@storybook/react';
import { BreakdownBar } from './BreakdownBar';

const meta: Meta<typeof BreakdownBar> = {
  title: 'Feedback/BreakdownBar',
  component: BreakdownBar,
  tags: ['autodocs'],
  argTypes: {
    total: { control: 'number' },
    height: { control: 'text' },
    showLabels: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    total: 100,
    items: [
      { value: 30, color: 'bg-emerald-500', label: 'Done', title: '30% Done' },
      { value: 45, color: 'bg-amber-500', label: 'In Progress', title: '45% In Progress' },
      { value: 25, color: 'bg-stone-300', label: 'Remaining', title: '25% Remaining' },
    ],
  },
};

export const TimeBudget: Story = {
  args: {
    total: 480,
    height: 'h-6',
    items: [
      { value: 120, color: 'bg-indigo-300', label: 'FIXED', textClassName: 'text-indigo-900' },
      { value: 60, color: 'bg-amber-200', label: 'MEALS', textClassName: 'text-amber-900' },
      { value: 45, color: 'bg-emerald-200', label: 'BREAKS', textClassName: 'text-emerald-900' },
    ],
  },
};

export const Compact: Story = {
  args: {
    total: 100,
    height: 'h-2',
    showLabels: false,
    items: [
      { value: 70, color: 'bg-indigo-500' },
      { value: 30, color: 'bg-indigo-100' },
    ],
  },
};
