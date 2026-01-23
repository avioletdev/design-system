import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { NumberInput } from './NumberInput';
import { Coffee, Moon } from 'lucide-react';

const meta: Meta<typeof NumberInput> = {
  title: 'Inputs/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.value);
    return <NumberInput {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Duration',
    value: 30,
    suffix: 'min',
    icon: <Coffee size={16} className="text-stone-400" />,
  },
};

export const WithHint: Story = {
  args: {
    label: 'Sleep Goal',
    value: 8,
    suffix: 'hrs',
    icon: <Moon size={16} className="text-stone-400" />,
    hint: 'Recommended for optimal recovery.',
    min: 4,
    max: 12,
  },
};
