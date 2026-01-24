import type { Meta, StoryObj } from '@storybook/react';
import { WelcomeHero } from '../layout/WelcomeHero';
import { Sun, Sparkles, ArrowRight } from 'lucide-react';

const meta: Meta<typeof WelcomeHero> = {
    title: 'Views/MorningWelcome',
    component: WelcomeHero,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;
type Story = StoryObj<typeof WelcomeHero>;

export const Default: Story = {
    args: {
        isOpen: true,
        icon: Sun,
        title: "Good Morning!",
        subtitle: "Ready to conquer the day? Let's get your schedule sorted out.",
        actions: [
            {
                label: "Plan My Day",
                onClick: () => console.log("Plan My Day clicked"),
                icon: <Sparkles size={20} className="text-indigo-400" />,
                variant: 'primary'
            },
            {
                label: "Just Dive In",
                onClick: () => console.log("Just Dive In clicked"),
                icon: <ArrowRight size={18} />,
                variant: 'secondary'
            }
        ]
    }
};

export const LateStart: Story = {
    args: {
        isOpen: true,
        icon: Sun,
        title: "Heading Out Already?",
        subtitle: "It's a bit later than usual, but we can still make the most of it.",
        gradientClassName: "from-amber-500 to-orange-600",
        actions: [
            {
                label: "Catch Up",
                onClick: () => console.log("Catch Up clicked"),
                icon: <Sparkles size={20} className="text-white" />,
                variant: 'primary',
                className: "bg-orange-600 hover:bg-orange-700"
            },
            {
                label: "Start Slow",
                onClick: () => console.log("Start Slow clicked"),
                variant: 'secondary'
            }
        ]
    }
};
