import type { Meta, StoryObj } from '@storybook/react';
import { StackCard } from './StackCard';
import { 
    PileActivityCard, 
    PileEventCard, 
    PileWinderCard, 
    PileFooterCard, 
    PileNowLine, 
    PileSidebarLabel,
    PileConnectorPath
} from '../pile';
import { Coffee, Briefcase, Zap } from 'lucide-react';

const meta: Meta<typeof StackCard> = {
  title: 'Cards/StackCard',
  component: StackCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="p-20 relative h-96">
      <StackCard {...args} rotation={-5} offsetX={-20} zIndex={10}>
         <div className="p-8 h-full flex flex-col justify-center items-center text-stone-400">
            <p className="font-bold">Card Content</p>
         </div>
      </StackCard>
    </div>
  ),
  args: {
    isExpanded: true,
  },
};

export const DailyPile: Story = {
  render: () => {
    const items = [
      { id: 1, type: 'event', label: 'Morning Coffee', time: '08:00', rotation: -2, offsetX: -10, height: 120, color: 'bg-white' },
      { 
        id: 2, 
        type: 'transition', 
        label: 'Prep & Travel', 
        time: '08:45', 
        rotation: 3, 
        offsetX: 15, 
        height: 60, 
        color: 'bg-gradient-to-r from-stone-50 to-amber-50/50',
        travel: { mode: 'Drive', duration: 15 },
        prep: { type: 'Pack', duration: 5 }
      },
      { id: 3, type: 'event', label: 'Deep Work Session', time: '09:00', rotation: -1, offsetX: -5, height: 180, color: 'bg-white', active: true },
      { 
        id: 4, 
        type: 'project', 
        label: 'Project: Mind-Full', 
        time: '11:00', 
        rotation: 5, 
        offsetX: 20, 
        height: 285, 
        color: 'bg-indigo-50 border-indigo-100',
        sessionsCount: 12,
        secondaryIcons: ['Architecture', 'Logic', 'Refactor']
      },
      { id: 5, type: 'travel', label: 'Commute Home', time: '17:30', rotation: 1, offsetX: -15, height: 100, color: 'bg-[repeating-linear-gradient(45deg,white,white_10px,#f5f5f4_10px,#f5f5f4_20px)]' },
    ];

    const connectorPoints = items.map((item, idx) => ({
        height: item.height,
        top: items.slice(0, idx).reduce((acc, curr) => acc + curr.height + 24, 0),
        offsetX: item.offsetX
    }));

    return (
      <div className="p-10 bg-stone-50 min-h-screen">
        <div className="max-w-md mx-auto relative flex flex-col gap-4">
          <div className="mb-12">
            <h1 className="text-2xl font-black text-stone-900">Daily Pile</h1>
            <p className="text-sm text-stone-500">Your day, stacked.</p>
          </div>

          <div className="relative" style={{ height: '1000px' }}>
            <PileConnectorPath 
                items={connectorPoints} 
                centerX={224} 
                className="opacity-50"
            />

            {items.map((item, idx) => {
                const targetTop = connectorPoints[idx].top;
                
                return (
                    <div key={item.id} className="relative">
                        <PileSidebarLabel 
                            time={item.time} 
                            location={item.type === 'event' ? 'Main Office' : undefined}
                            className="absolute"
                            style={{ top: targetTop + (item.height / 2) - 20 }}
                        />
                        <StackCard
                            isExpanded={true}
                            rotation={item.rotation}
                            offsetX={item.offsetX}
                            zIndex={idx + 1}
                            active={item.active}
                            className="absolute inset-x-0 mx-auto w-full"
                            style={{ top: targetTop }}
                            height={item.height}
                        >
                            {item.type === 'event' ? (
                                <PileEventCard 
                                    title={item.label}
                                    start={new Date(new Date().setHours(parseInt(item.time.split(':')[0]), 0))}
                                    totalMinutes={60}
                                    icon={<Briefcase size={18} />}
                                    location="Main Office"
                                />
                            ) : item.type === 'project' ? (
                                <PileActivityCard 
                                    type="project"
                                    title={item.label}
                                    start={new Date(new Date().setHours(11, 0))}
                                    totalMinutes={120}
                                    projectColor="#6366f1"
                                    sessionsCount={item.sessionsCount}
                                    secondaryIcons={item.secondaryIcons || [<Zap size={12} key="1" />, <Coffee size={12} key="2" />]}
                                />
                            ) : item.type === 'prep' || item.type === 'travel' || item.type === 'transition' ? (
                                <PileWinderCard 
                                    type={item.type as any}
                                    title={item.label}
                                    travel={item.travel || (item.type === 'travel' ? { mode: 'Car', duration: 20 } : undefined)}
                                    prep={item.prep || (item.type === 'prep' ? { type: 'Focus', duration: 15 } : undefined)}
                                />
                            ) : (
                                <div className="p-6 h-full flex items-center justify-center font-bold text-stone-400">
                                    {item.label}
                                </div>
                            )}
                        </StackCard>
                    </div>
                );
            })}
            
            {/* Now Line & Footer */}
            <div className="absolute inset-x-0" style={{ top: '350px', zIndex: 100 }}>
                <PileNowLine />
            </div>
            <div className="absolute inset-x-0" style={{ top: '850px' }}>
                <PileFooterCard />
            </div>
          </div>
        </div>
      </div>
    );
  },
  args: {
    isExpanded: true,
  },
};
