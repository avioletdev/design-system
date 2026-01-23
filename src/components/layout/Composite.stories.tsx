import type { Meta, StoryObj } from '@storybook/react';
import { Section } from './Section';
import { TimeInput } from '../inputs/TimeInput';
import { NumberInput } from '../inputs/NumberInput';
import { Toggle } from '../inputs/Toggle';
import { Clock, Coffee, Bell } from 'lucide-react';

const meta: Meta = {
  title: 'Composites/SettingsGroup',
  tags: ['autodocs'],
};

export default meta;

export const RoutineSettings: StoryObj = {
  render: () => (
    <div className="max-w-md p-4 space-y-6">
      <Section title="Morning Routine" icon={<Clock size={18} />}>
        <TimeInput label="Wake Up" value="07:00" onChange={() => {}} icon={<Clock size={16} />} />
        <NumberInput label="Morning Buffer" value={30} onChange={() => {}} suffix="min" icon={<Coffee size={16} />} />
      </Section>

      <Section title="Preferences" icon={<Bell size={18} />}>
        <Toggle label="Daily Briefing" checked={true} onChange={() => {}} />
        <Toggle label="Quiet Hours" checked={false} onChange={() => {}} />
      </Section>
    </div>
  ),
};
