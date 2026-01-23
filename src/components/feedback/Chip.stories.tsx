import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'Feedback/Chip',
  component: Chip,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Pending',
    variant: 'default',
  },
};

export const Project: Story = {
  args: {
    children: 'Design System',
    variant: 'default',
    dotColor: '#6366f1',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex gap-2 items-center flex-wrap">
      <Chip variant="default">Default</Chip>
      <Chip variant="primary">Primary</Chip>
      <Chip variant="warning">Warning</Chip>
      <Chip variant="success">Success</Chip>
      <Chip variant="danger">Danger</Chip>
    </div>
  ),
};

export const RoundedLg: Story = {
  args: {
    children: '15m Prep',
    rounded: 'lg',
    variant: 'warning',
  },
};

export const Premium: Story = {
  args: {
    children: 'Premium Goal',
    variant: 'primary',
  },
};
