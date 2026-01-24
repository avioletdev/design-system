import type { Meta, StoryObj } from '@storybook/react';
import { MobileMenu } from './MobileMenu';
import { 
    LayoutGrid, 
    Target, 
    KanbanSquare, 
    Calendar, 
    Layers, 
    Zap, 
    UserCircle, 
    HelpCircle, 
    LogOut 
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../buttons/Button';

const meta: Meta<typeof MobileMenu> = {
    title: 'Navigation/MobileMenu',
    component: MobileMenu,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
        viewport: {
            defaultViewport: 'mobile1',
        },
    },
};

export default meta;
type Story = StoryObj<typeof MobileMenu>;

const sections = [
    {
        title: 'Navigation',
        items: [
            { id: 'dashboard', label: 'Dashboard', icon: <LayoutGrid size={20} />, onClick: () => {}, isActive: true },
            { id: 'sprint', label: 'Sprint', icon: <Target size={20} />, onClick: () => {} },
            { id: 'kanban', label: 'Kanban', icon: <KanbanSquare size={20} />, onClick: () => {} },
            { id: 'calendar', label: 'Calendar', icon: <Calendar size={20} />, onClick: () => {} },
            { id: 'backlog', label: 'Backlog', icon: <Layers size={20} />, onClick: () => {} },
        ],
    },
    {
        title: 'Quick Actions',
        items: [
            { id: 'energy', label: 'Energy Level (85%)', icon: <Zap size={20} />, onClick: () => {} },
            { id: 'profile', label: 'User Profile & Settings', icon: <UserCircle size={20} />, onClick: () => {} },
            { id: 'help', label: 'Help & Tours', icon: <HelpCircle size={20} />, onClick: () => {} },
        ],
    }
];

export const FullNavigation: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(true);
        return (
            <div className="bg-stone-50 h-screen w-full">
                <div className="p-4 border-b bg-white flex justify-between items-center">
                    <span className="font-bold">App Header</span>
                    <Button variant="ghost" size="icon" onClick={() => setIsOpen(true)}>
                        <LayoutGrid size={24} />
                    </Button>
                </div>
                <MobileMenu 
                    {...args} 
                    isOpen={isOpen} 
                    onClose={() => setIsOpen(false)} 
                />
            </div>
        );
    },
    args: {
        sections: sections,
        footer: (
            <button className="flex items-center gap-4 p-4 rounded-xl text-red-600 active:bg-red-50 text-sm font-bold w-full">
                <LogOut size={20} className="text-red-400" />
                Sign Out
            </button>
        )
    },
};
