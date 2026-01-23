import type { Meta, StoryObj } from '@storybook/react';
import { Section } from './Section';
import { Settings, Info } from 'lucide-react';

const meta: Meta<typeof Section> = {
  title: 'Layout/Section',
  component: Section,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'General Settings',
    icon: <Settings size={18} />,
    children: (
      <div className="py-4 text-sm text-stone-600">
        This is a standard section with some content inside.
      </div>
    ),
  },
};

export const Highlighted: Story = {
  args: {
    title: 'Important Information',
    icon: <Info size={18} />,
    variant: 'highlighted',
    children: (
      <div className="py-4 text-sm text-amber-900">
        This section is highlighted to draw attention.
      </div>
    ),
  },
};
