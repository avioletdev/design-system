import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { AudioSelector } from './AudioSelector';

const meta: Meta<typeof AudioSelector> = {
  title: 'Inputs/AudioSelector',
  component: AudioSelector,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockOptions = [
  { value: 'rain', label: 'Heavy Rain', group: 'Nature' },
  { value: 'forest', label: 'Birdsong', group: 'Nature' },
  { value: 'lofi', label: 'Study Beats', group: 'Lo-Fi' },
  { value: 'cafe', label: 'Busy Cafe', group: 'Ambient' },
];

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(args.value);
    return <AudioSelector {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Focus Soundtrack',
    value: 'lofi',
    options: mockOptions,
    onPreview: () => console.log('preview'),
    onUpload: () => console.log('upload'),
  },
};

export const Uploading: Story = {
  args: {
    label: 'Voiceover',
    value: '',
    options: [],
    isUploading: true,
  },
};
