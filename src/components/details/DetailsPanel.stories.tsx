import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { 
    DetailsPanel, 
    DetailsPanelHeader, 
    DetailsPanelContent, 
    DetailsPanelFooter,
    SessionLog
} from './';
import { MetadataGrid, MetadataField } from '../layout/Metadata';
import { DescriptionSection } from '../layout/DescriptionSection';
import { 
    Timeline, 
    TimelineEditor, 
    GroupedTimelineViewer 
} from '../timelines';
import { MetricBadge } from '../feedback/MetricBadge';
import { Chip } from '../feedback/Chip';
import { Button } from '../buttons/Button';
import { 
    Calendar, 
    MapPin, 
    Clock, 
    Briefcase, 
    Tag as TagIcon, 
    CheckCircle2, 
    Trash2,
    Play,
    Coffee,
    Car
} from 'lucide-react';

const meta: Meta<typeof DetailsPanel> = {
    title: 'Details/DetailsPanel',
    component: DetailsPanel,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;
type Story = StoryObj<typeof DetailsPanel>;

export const ActivityDetails: Story = {
    render: () => (
        <div className="h-screen bg-stone-100 flex items-center justify-center p-8">
            <div className="w-full max-w-2xl h-[600px] shadow-2xl rounded-3xl overflow-hidden">
                <DetailsPanel accentBarColor="#6366f1">
                    <DetailsPanelHeader 
                        title="Draft Technical Architecture"
                        icon={<Briefcase size={32} />}
                        chips={
                            <>
                                <Chip variant="primary" dotColor="#6366f1">Project: MindFull</Chip>
                                <Chip variant="warning" dotColor="#fbbf24">High Priority</Chip>
                            </>
                        }
                        actions={
                            <Button variant="ghost" className="text-red-500 hover:bg-red-50">
                                <Trash2 size={20} />
                            </Button>
                        }
                    />
                    
                    <DetailsPanelContent>
                        {/* Status Section */}
                        <div className="flex gap-2">
                             <MetricBadge icon={Clock} value="45m" variant="info" title="Duration" />
                             <MetricBadge icon={CheckCircle2} value="In Progress" variant="success" />
                        </div>

                        {/* Metadata Grid */}
                        <MetadataGrid>
                            <MetadataField icon={<Calendar size={18} />} label="Date">
                                Today, Oct 24
                            </MetadataField>
                            <MetadataField icon={<Clock size={18} />} label="Time">
                                09:00 AM - 09:45 AM
                            </MetadataField>
                            <MetadataField icon={<MapPin size={18} />} label="Location">
                                Remote / Zoom
                            </MetadataField>
                            <MetadataField icon={<TagIcon size={18} />} label="Labels">
                                Tech, Backend, Planning
                            </MetadataField>
                        </MetadataGrid>

                        {/* Description */}
                        <DescriptionSection 
                            label="Notes & Context"
                            value="Flesh out the relationship between the worker thread and the main scheduler. Need to ensure lock-free access to the task queue."
                        />

                        {/* Timeline snippet */}
                        <div className="space-y-4 pt-4 border-t border-stone-100">
                            <h4 className="text-xs font-black uppercase tracking-widest text-stone-400">Sequence</h4>
                            <Timeline 
                                events={[
                                    { id: 1, time: '2023-10-24T08:30:00', label: 'Commute', type: 'prep', icon: <Car size={14} />, duration: 15 },
                                    { id: 2, time: '2023-10-24T08:45:00', label: 'Coffee Prep', type: 'prep', icon: <Coffee size={14} />, duration: 5 },
                                    { id: 3, time: '2023-10-24T09:00:00', label: 'Focus Session', type: 'start' },
                                ]}
                            />
                        </div>

                        {/* History Section */}
                        <div className="pt-4 border-t border-stone-100">
                             <SessionLog 
                                title="Focus History"
                                sessions={[
                                    { id: '1', start: '2023-10-23T09:00:00', end: '2023-10-23T09:30:00' },
                                    { id: '2', start: '2023-10-22T14:00:00', end: '2023-10-22T14:45:00' },
                                    { id: 'active', start: '2023-10-24T09:00:00' }
                                ]}
                                footerMessage="Tracked sessions provide the reality pillar for your planning system."
                             />
                        </div>
                    </DetailsPanelContent>

                    <DetailsPanelFooter>
                        <div className="flex items-center gap-4">
                            <Button variant="secondary" size="premium">Edit Details</Button>
                        </div>
                        <Button variant="primary" className="gap-2">
                            <Play size={18} fill="currentColor" />
                            Start Session
                        </Button>
                    </DetailsPanelFooter>
                </DetailsPanel>
            </div>
        </div>
    ),
};

export const GroupedSequence: Story = {
    render: () => (
        <div className="h-screen bg-stone-100 flex items-center justify-center p-8">
            <div className="w-full max-w-2xl bg-white shadow-2xl rounded-3xl p-8">
                <GroupedTimelineViewer 
                    events={[
                        { id: 1, title: 'Morning Coffee', start: '2023-10-24T08:00:00', end: '2023-10-24T08:30:00', driver: 'coffee', icon: <Coffee size={14} /> },
                        { id: 2, title: 'Email Triage', start: '2023-10-24T08:35:00', end: '2023-10-24T09:00:00', driver: 'work', icon: <Briefcase size={14} /> },
                        { id: 3, title: 'Deep Work: Design DS', start: '2023-10-24T09:15:00', end: '2023-10-24T11:00:00', driver: 'writing', icon: <Play size={14} />, travelTimeMinutes: 10, travelMode: 'drive' },
                    ]}
                />
            </div>
        </div>
    )
};

export const SchedulingEditor: Story = {
    render: () => {
        const [start, setStart] = React.useState('2023-10-24T09:00');
        const [end, setEnd] = React.useState('2023-10-24T10:30');
        
        return (
            <div className="h-screen bg-stone-100 flex items-center justify-center p-8">
                <div className="w-full max-w-lg">
                    <TimelineEditor 
                        start={start}
                        end={end}
                        onStartChange={setStart}
                        onEndChange={setEnd}
                        travelMode="drive"
                        travelTime="15"
                        onTravelModeChange={() => {}}
                        onTravelTimeChange={() => {}}
                        prepType="pack"
                        prepTime="5"
                        onPrepTypeChange={() => {}}
                        onPrepTimeChange={() => {}}
                        travelOptions={[
                            { id: 'drive', icon: Car, label: 'Drive' },
                            { id: 'walk', icon: MapPin, label: 'Walk' }
                        ]}
                        prepOptions={[
                            { id: 'pack', icon: Clock, label: 'Pack' },
                            { id: 'coffee', icon: Coffee, label: 'Coffee' }
                        ]}
                    />
                </div>
            </div>
        );
    }
};

export const EditingDetails: Story = {
    render: () => {
        const [title, setTitle] = React.useState('Draft Technical Architecture');
        const [notes, setNotes] = React.useState('Flesh out the relationship between the worker thread and the main scheduler.');
        
        return (
            <div className="h-screen bg-stone-100 flex items-center justify-center p-8">
                <div className="w-full max-w-2xl h-[600px] shadow-2xl rounded-3xl overflow-hidden">
                    <DetailsPanel accentBarColor="#6366f1">
                        <DetailsPanelHeader 
                            title={title}
                            isEditing={true}
                            onTitleChange={setTitle}
                            icon={<Briefcase size={32} />}
                            chips={
                                <>
                                    <Chip variant="primary" dotColor="#6366f1">Project: MindFull</Chip>
                                </>
                            }
                            actions={
                                <Button variant="ghost" className="text-red-500 hover:bg-red-50">
                                    <Trash2 size={20} />
                                </Button>
                            }
                        />
                        
                        <DetailsPanelContent>
                            {/* Editable Description */}
                            <DescriptionSection 
                                label="Notes & Context"
                                value={notes}
                                isEditing={true}
                                onChange={setNotes}
                            />

                            {/* Metadata Grid (still visible in edit mode) */}
                            <MetadataGrid>
                                <MetadataField icon={<Calendar size={18} />} label="Date">
                                    Today, Oct 24
                                </MetadataField>
                                <MetadataField icon={<Clock size={18} />} label="Time">
                                    09:00 AM - 09:45 AM
                                </MetadataField>
                            </MetadataGrid>
                        </DetailsPanelContent>

                        <DetailsPanelFooter>
                            <Button variant="ghost">Cancel</Button>
                            <Button variant="save" className="gap-2">
                                <CheckCircle2 size={18} />
                                Save Changes
                            </Button>
                        </DetailsPanelFooter>
                    </DetailsPanel>
                </div>
            </div>
        );
    },
};

export const GroupedDetails: Story = {
    render: () => (
        <div className="h-screen bg-stone-100 flex items-center justify-center p-8">
            <div className="w-full max-w-2xl h-[600px] shadow-2xl rounded-3xl overflow-hidden">
                <DetailsPanel accentBarColor="#10b981">
                    <DetailsPanelHeader 
                        title="3 Events"
                        icon={<Calendar size={32} />}
                        chips={
                            <>
                                <Chip variant="success" dotColor="#10b981">Grouped View</Chip>
                                <Chip variant="default">Morning Block</Chip>
                            </>
                        }
                    />
                    
                    <DetailsPanelContent>
                        {/* Grouped Timeline View */}
                        <div className="space-y-4">
                            <h4 className="text-xs font-black uppercase tracking-widest text-stone-400">Events in This Group</h4>
                            <GroupedTimelineViewer 
                                events={[
                                    { id: 1, title: 'Morning Coffee', start: '2023-10-24T08:00:00', end: '2023-10-24T08:30:00', driver: 'coffee', icon: <Coffee size={14} /> },
                                    { id: 2, title: 'Email Triage', start: '2023-10-24T08:35:00', end: '2023-10-24T09:00:00', driver: 'work', icon: <Briefcase size={14} /> },
                                    { id: 3, title: 'Deep Work Session', start: '2023-10-24T09:15:00', end: '2023-10-24T11:00:00', driver: 'focus', icon: <Play size={14} /> },
                                ]}
                            />
                        </div>

                        {/* Summary Metrics */}
                        <div className="flex gap-2 pt-4 border-t border-stone-100">
                            <MetricBadge icon={Clock} value="3h" variant="info" title="Total Duration" />
                            <MetricBadge icon={CheckCircle2} value="Active" variant="success" />
                        </div>
                    </DetailsPanelContent>

                    <DetailsPanelFooter>
                        <Button variant="secondary" size="premium">View All</Button>
                        <Button variant="primary" className="gap-2">
                            <Play size={18} fill="currentColor" />
                            Start Next
                        </Button>
                    </DetailsPanelFooter>
                </DetailsPanel>
            </div>
        </div>
    ),
};
