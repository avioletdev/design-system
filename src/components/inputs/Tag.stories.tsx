import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from './Tag';
import { ShoppingBag, Zap, Briefcase } from 'lucide-react';

const meta: Meta<typeof Tag> = {
  title: 'Inputs/Tag',
  component: Tag,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Shopping',
    color: 'stone',
  },
};

export const Solid: Story = {
  render: () => (
    <div className="flex gap-2 items-center flex-wrap">
      <Tag color="indigo" variant="solid">Solid Indigo</Tag>
      <Tag color="amber" variant="solid">Solid Amber</Tag>
      <Tag color="emerald" variant="solid">Solid Emerald</Tag>
    </div>
  ),
};

export const Outline: Story = {
  render: () => (
    <div className="flex gap-2 items-center flex-wrap">
      <Tag color="indigo" variant="outline">Outline Indigo</Tag>
      <Tag color="amber" variant="outline">Outline Amber</Tag>
      <Tag color="emerald" variant="outline">Outline Emerald</Tag>
    </div>
  ),
};

export const Minimal: Story = {
  render: () => (
    <div className="flex gap-2 items-center flex-wrap">
      <Tag color="indigo" variant="minimal" icon={<Zap size={12} />}>Minimal Indigo</Tag>
      <Tag color="amber" variant="minimal" icon={<Zap size={12} />}>Minimal Amber</Tag>
      <Tag color="emerald" variant="minimal" icon={<Zap size={12} />}>Minimal Emerald</Tag>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Tag size="sm" icon={<ShoppingBag size={10} />}>Small Tag</Tag>
      <Tag size="md" icon={<ShoppingBag size={12} />}>Medium Tag</Tag>
      <Tag size="lg" icon={<ShoppingBag size={14} />}>Large Tag</Tag>
    </div>
  ),
};
export const Deletable: Story = {
  render: () => (
    <div className="flex gap-2 items-center flex-wrap">
      <Tag color="emerald" variant="solid" onDelete={() => console.log('Delete emerald')}>Emerald Activity</Tag>
      <Tag color="indigo" variant="outline" onDelete={() => console.log('Delete indigo')}>Indigo Task</Tag>
      <Tag color="amber" variant="minimal" onDelete={() => console.log('Delete amber')}>Amber Note</Tag>
    </div>
  ),
};

export const Categories: Story = {
  render: () => (
    <div className="flex gap-4 items-center flex-wrap">
      <Tag color="rose" variant="solid" icon={<Briefcase size={12} />}>Work</Tag>
      <Tag color="cyan" variant="solid" icon={<Zap size={12} />}>Personal</Tag>
      <Tag color="emerald" variant="solid" icon={<ShoppingBag size={12} />}>Shopping</Tag>
    </div>
  ),
};
