import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from './Toggle';
import { Bell, Sun, Moon } from 'lucide-react';

const meta: Meta<typeof Toggle> = {
  title: 'Inputs/Toggle',
  component: Toggle,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {
  render: (args) => {
    const [checked, setChecked] = React.useState(args.checked);
    return <Toggle {...args} checked={checked} onChange={setChecked} />;
  },
  args: {
    label: 'Enable Notifications',
    checked: false,
  },
};

export const IconMode: Story = {
  render: (args) => {
    const [checked, setChecked] = React.useState(args.checked);
    return <Toggle {...args} checked={checked} onChange={setChecked} />;
  },
  args: {
    checked: true,
    iconMode: {
      leftIcon: <Bell size={16} />,
      rightIcon: <Bell size={16} fill="currentColor" />,
    },
  },
};

export const Segmented: Story = {
  render: (args) => {
    const [checked, setChecked] = React.useState(args.checked);
    return <Toggle {...args} checked={checked} onChange={setChecked} />;
  },
  args: {
    checked: false,
    iconMode: {
      variant: 'segmented',
      leftIcon: <Sun size={16} />,
      rightIcon: <Moon size={16} />,
      leftTitle: 'Light Mode',
      rightTitle: 'Dark Mode',
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Premium Feature',
    checked: false,
    disabled: true,
  },
};
