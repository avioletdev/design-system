import type { Meta, StoryObj } from '@storybook/react';
import { TimeBudgetHeader } from './TimeBudgetHeader';

const meta: Meta<typeof TimeBudgetHeader> = {
  title: 'Layout/TimeBudgetHeader',
  component: TimeBudgetHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Plan Your Friday',
    dateStr: 'Friday, Jan 23, 2026',
    budget: {
      freeMinutes: 120,
      fixedMinutes: 240,
      mealMinutes: 60,
      requiredBreaksMinutes: 60,
      totalDayMinutes: 480,
    },
    onClose: () => console.log('close'),
  },
};
