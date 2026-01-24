import type { Meta, StoryObj } from '@storybook/react';
import { Drawer } from './Drawer';
import { useState } from 'react';
import { Button } from '../buttons/Button';

const meta: Meta<typeof Drawer> = {
    title: 'Layout/Drawer',
    component: Drawer,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const BottomSheet: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <div className="p-8 h-screen bg-stone-50">
                <Button onClick={() => setIsOpen(true)}>Open Bottom Sheet</Button>
                <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
                    <div className="space-y-4">
                        <p className="text-stone-600 font-medium">
                            This is a mobile-first bottom sheet that slides up from the bottom.
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                            <Button variant="secondary" className="w-full">Cancel</Button>
                            <Button className="w-full">Confirm</Button>
                        </div>
                    </div>
                </Drawer>
            </div>
        );
    },
    args: {
        title: 'Action Menu',
        side: 'bottom',
    },
};

export const SideDrawer: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <div className="p-8 h-screen bg-stone-50">
                <Button onClick={() => setIsOpen(true)}>Open Side Drawer</Button>
                <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
                    <div className="space-y-6 py-4">
                        <section>
                            <h4 className="text-xs font-black uppercase tracking-widest text-stone-400 mb-2">Settings</h4>
                            <div className="space-y-2">
                                <div className="h-10 bg-stone-100 rounded-xl" />
                                <div className="h-10 bg-stone-100 rounded-xl" />
                            </div>
                        </section>
                        <section>
                            <h4 className="text-xs font-black uppercase tracking-widest text-stone-400 mb-2">Account</h4>
                            <div className="h-20 bg-stone-100 rounded-xl" />
                        </section>
                    </div>
                </Drawer>
            </div>
        );
    },
    args: {
        title: 'Application Settings',
        side: 'right',
    },
};

export const FullScreenTop: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <div className="p-8 h-screen bg-stone-50">
                <Button onClick={() => setIsOpen(true)}>Open Menu</Button>
                <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} side="top" fullScreen>
                    <div className="flex flex-col h-full p-8 pt-24 bg-white">
                        <section className="mb-8">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-4 ml-2">Main Navigation</h4>
                            <div className="space-y-2">
                                <Button variant="secondary" size="lg" className="w-full justify-start border-none bg-indigo-50 text-indigo-700">Dashboard</Button>
                                <Button variant="ghost" size="lg" className="w-full justify-start text-stone-600">Projects</Button>
                                <Button variant="ghost" size="lg" className="w-full justify-start text-stone-600">Tasks</Button>
                            </div>
                        </section>
                        <div className="mt-auto">
                            <Button variant="danger" size="lg" className="w-full">Sign Out</Button>
                        </div>
                    </div>
                </Drawer>
            </div>
        );
    },
};
