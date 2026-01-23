import type { Meta, StoryObj } from '@storybook/react';
import { Timer } from './Timer';

const meta: Meta<typeof Timer> = {
  title: 'Feedback/Timer',
  component: Timer,
  tags: ['autodocs'],
  argTypes: {
    mode: { control: 'select', options: ['countdown', 'timer'] },
    variant: { control: 'select', options: ['indigo', 'green', 'amber'] },
    compact: { control: 'boolean' },
    showWarning: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Countdown: Story = {
  args: {
    mode: 'countdown',
    remainingTime: 120,
    totalTime: 300,
    isRunning: true,
    label: 'Focus',
    subLabel: 'Deep Work',
    onStart: () => console.log('start'),
    onPause: () => console.log('pause'),
    onReset: () => console.log('reset'),
  },
};

export const TimerMode: Story = {
  args: {
    mode: 'timer',
    remainingTime: 450,
    isRunning: false,
    variant: 'green',
    label: 'Exercise',
    onStart: () => {},
    onPause: () => {},
    onReset: () => {},
  },
};

export const Compact: Story = {
  args: {
    mode: 'countdown',
    remainingTime: 45,
    totalTime: 60,
    isRunning: true,
    compact: true,
    label: 'Quick',
    onStart: () => {},
    onPause: () => {},
    onReset: () => {},
  },
};

export const Warning: Story = {
  args: {
    mode: 'countdown',
    remainingTime: 5,
    totalTime: 60,
    isRunning: true,
    showWarning: true,
    warningText: 'Almost up!',
    variant: 'amber',
    onStart: () => {},
    onPause: () => {},
    onReset: () => {},
  },
};
