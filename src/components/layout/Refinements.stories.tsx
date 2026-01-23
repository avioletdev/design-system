import type { Meta, StoryObj } from '@storybook/react';
import { DetailsPanelHeader } from '../details/DetailsPanel';
import { MetadataField, MetadataGrid } from './Metadata';
import { DescriptionSection } from './DescriptionSection';
import { Calendar, MapPin, Mail, AlignLeft } from 'lucide-react';

const meta: Meta = {
  title: 'Layout/Refinements',
  tags: ['autodocs'],
};

export default meta;

export const AlignmentFixes: StoryObj = {
  render: () => (
    <div className="space-y-12 p-8 bg-stone-50 min-h-screen">
      <section>
        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Details Header Alignment</h3>
        <div className="bg-white border rounded-3xl overflow-hidden shadow-sm">
          <DetailsPanelHeader 
            title="Alignment Test Project" 
            icon={<Calendar size={32} />} 
          />
        </div>
      </section>

      <section>
        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Metadata Field Alignment & Max Width</h3>
        <MetadataGrid>
          <MetadataField icon={<MapPin size={18} />} label="Location">
             Building 4, Room 102 (The Big One)
          </MetadataField>
          <MetadataField icon={<Mail size={18} />} label="Contact">
             avery@example.com (Primary)
          </MetadataField>
        </MetadataGrid>
      </section>

      <section>
        <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4">Description Section Alignment</h3>
        <DescriptionSection 
          icon={<AlignLeft size={18} />} 
          value="This is a test of the alignment between the sidebar icon and the label/text content. It should look balanced and premium." 
        />
      </section>
    </div>
  )
};
