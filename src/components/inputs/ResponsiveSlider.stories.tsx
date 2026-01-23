import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ResponsiveSlider } from './ResponsiveSlider';

const meta: Meta<typeof ResponsiveSlider> = {
  title: 'Inputs/ResponsiveSlider',
  component: ResponsiveSlider,
  tags: ['autodocs'],
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.value);
    return <ResponsiveSlider {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Focus Level',
    value: 0.5,
    min: 0,
    max: 1,
    step: 0.1,
    suffix: '%',
    formatValue: (v) => `${Math.round(v * 100)}%`,
  },
};

export const LargeRange: Story = {
  args: {
    label: 'Memory Limit',
    value: 512,
    min: 64,
    max: 2048,
    step: 64,
    suffix: 'MB',
  },
};
