import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { TimeInput } from './TimeInput';
import { Clock } from 'lucide-react';

const meta: Meta<typeof TimeInput> = {
  title: 'Inputs/TimeInput',
  component: TimeInput,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.value);
    return <TimeInput {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Start Time',
    value: '09:00',
    icon: <Clock size={16} className="text-stone-400" />,
  },
};

export const Required: Story = {
  args: {
    label: 'Deadline',
    value: '17:00',
    required: true,
  },
};
