import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Search } from './Search';
import { Search as SearchIcon } from 'lucide-react';

const meta: Meta<typeof Search> = {
  title: 'Inputs/Search',
  component: Search,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.value);
    return <Search {...args} value={value} onChange={setValue} />;
  },
  args: {
    value: '',
    placeholder: 'Search for highlights...',
  },
};

export const WithIcon: Story = {
  args: {
    value: '',
    leftIcon: <SearchIcon size={16} />,
    placeholder: 'Find projects...',
  },
};
