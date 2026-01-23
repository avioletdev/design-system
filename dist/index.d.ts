import React from 'react';
import { HTMLMotionProps } from 'framer-motion';

/**
 * Button Component
 *
 * A versatile button with multiple variants and sizes.
 * Includes micro-interactions via Framer Motion.
 *
 * Note: This is a "dumb" component. Sound effects or other
 * side effects should be handled via onClick in the consuming app.
 */

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'save' | 'cancel' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';
interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    children?: React.ReactNode;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}
declare const Button: React.ForwardRefExoticComponent<Omit<ButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;

/**
 * Floating Action Button Component
 */

interface FloatingButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    variant?: 'primary' | 'secondary';
    size?: 'sm' | 'md' | 'lg';
    position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
}
declare const FloatingButton: React.FC<FloatingButtonProps>;

/**
 * Input Component
 *
 * A styled text input with label, validation, and error display.
 */

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
    label?: string;
    error?: string;
    leftIcon?: React.ReactNode;
    required?: boolean;
    validate?: (value: string) => string | undefined;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;

/**
 * Select Component
 *
 * A styled select dropdown with label and validation.
 */

interface SelectOption {
    value: string | number;
    label: string;
}
interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
    label?: string;
    error?: string;
    options?: SelectOption[];
    required?: boolean;
    validate?: (value: string) => string | undefined;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}
declare const Select: React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLSelectElement>>;

/**
 * Toggle Component
 *
 * A switch toggle with optional icon mode.
 */

interface ToggleProps {
    label?: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    iconMode?: {
        checkedIcon: React.ReactNode;
        uncheckedIcon: React.ReactNode;
    };
}
declare const Toggle: React.FC<ToggleProps>;

/**
 * Textarea Component
 */

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    required?: boolean;
}
declare const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<HTMLTextAreaElement>>;

/**
 * Slider Component
 *
 * A customizable range input for numeric values.
 */

interface SliderProps {
    label?: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    showValue?: boolean;
    unit?: string;
    formatValue?: (value: number) => string;
    disabled?: boolean;
}
declare const Slider: React.FC<SliderProps>;

/**
 * Design System Color Tokens
 *
 * Centralized color palette for the Mind-Full design system.
 * These are the core semantic colors used throughout the UI.
 */
declare const ocean: {
    readonly 50: "#f0f9ff";
    readonly 100: "#e0f2fe";
    readonly 200: "#bae6fd";
    readonly 300: "#7dd3fc";
    readonly 400: "#38bdf8";
    readonly 500: "#0ea5e9";
    readonly 600: "#0284c7";
};
declare const sage: {
    readonly 100: "#f1f8f1";
    readonly 200: "#dbeedb";
    readonly 300: "#bce0bc";
    readonly 400: "#94ce94";
    readonly 500: "#6ebd6e";
};
declare const clay: {
    readonly 100: "#f9f1f0";
    readonly 500: "#d97777";
};
declare const semanticStyles: {
    readonly stone: {
        readonly bg: "bg-stone-100";
        readonly text: "text-stone-800";
        readonly border: "border-stone-500";
    };
    readonly fuchsia: {
        readonly bg: "bg-fuchsia-50";
        readonly text: "text-fuchsia-800";
        readonly border: "border-fuchsia-500";
    };
    readonly rose: {
        readonly bg: "bg-rose-50";
        readonly text: "text-rose-800";
        readonly border: "border-rose-500";
    };
    readonly blue: {
        readonly bg: "bg-blue-100";
        readonly text: "text-blue-800";
        readonly border: "border-blue-500";
    };
    readonly emerald: {
        readonly bg: "bg-emerald-50";
        readonly text: "text-emerald-800";
        readonly border: "border-emerald-500";
    };
    readonly orange: {
        readonly bg: "bg-orange-100";
        readonly text: "text-orange-800";
        readonly border: "border-orange-500";
    };
    readonly indigo: {
        readonly bg: "bg-indigo-100";
        readonly text: "text-indigo-800";
        readonly border: "border-indigo-500";
    };
    readonly amber: {
        readonly bg: "bg-amber-50";
        readonly text: "text-amber-800";
        readonly border: "border-amber-500";
    };
    readonly cyan: {
        readonly bg: "bg-cyan-50";
        readonly text: "text-cyan-800";
        readonly border: "border-cyan-500";
    };
    readonly violet: {
        readonly bg: "bg-violet-100";
        readonly text: "text-violet-800";
        readonly border: "border-violet-500";
    };
    readonly slate: {
        readonly bg: "bg-slate-100";
        readonly text: "text-slate-800";
        readonly border: "border-slate-500";
    };
    readonly yellow: {
        readonly bg: "bg-yellow-50";
        readonly text: "text-yellow-800";
        readonly border: "border-yellow-500";
    };
};
type SemanticStyle = keyof typeof semanticStyles;
/**
 * Get Tailwind classes for a semantic style.
 */
declare const getSemanticColors: (style: SemanticStyle) => {
    readonly bg: "bg-stone-100";
    readonly text: "text-stone-800";
    readonly border: "border-stone-500";
} | {
    readonly bg: "bg-fuchsia-50";
    readonly text: "text-fuchsia-800";
    readonly border: "border-fuchsia-500";
} | {
    readonly bg: "bg-rose-50";
    readonly text: "text-rose-800";
    readonly border: "border-rose-500";
} | {
    readonly bg: "bg-blue-100";
    readonly text: "text-blue-800";
    readonly border: "border-blue-500";
} | {
    readonly bg: "bg-emerald-50";
    readonly text: "text-emerald-800";
    readonly border: "border-emerald-500";
} | {
    readonly bg: "bg-orange-100";
    readonly text: "text-orange-800";
    readonly border: "border-orange-500";
} | {
    readonly bg: "bg-indigo-100";
    readonly text: "text-indigo-800";
    readonly border: "border-indigo-500";
} | {
    readonly bg: "bg-amber-50";
    readonly text: "text-amber-800";
    readonly border: "border-amber-500";
} | {
    readonly bg: "bg-cyan-50";
    readonly text: "text-cyan-800";
    readonly border: "border-cyan-500";
} | {
    readonly bg: "bg-violet-100";
    readonly text: "text-violet-800";
    readonly border: "border-violet-500";
} | {
    readonly bg: "bg-slate-100";
    readonly text: "text-slate-800";
    readonly border: "border-slate-500";
} | {
    readonly bg: "bg-yellow-50";
    readonly text: "text-yellow-800";
    readonly border: "border-yellow-500";
};
declare const colors: {
    readonly ocean: {
        readonly 50: "#f0f9ff";
        readonly 100: "#e0f2fe";
        readonly 200: "#bae6fd";
        readonly 300: "#7dd3fc";
        readonly 400: "#38bdf8";
        readonly 500: "#0ea5e9";
        readonly 600: "#0284c7";
    };
    readonly sage: {
        readonly 100: "#f1f8f1";
        readonly 200: "#dbeedb";
        readonly 300: "#bce0bc";
        readonly 400: "#94ce94";
        readonly 500: "#6ebd6e";
    };
    readonly clay: {
        readonly 100: "#f9f1f0";
        readonly 500: "#d97777";
    };
};

/**
 * Tag Component
 *
 * A colored badge/tag for displaying labels with semantic styling.
 * Uses the semantic style system for consistent colors.
 */

interface TagProps {
    children: React.ReactNode;
    /** Semantic color style */
    color?: SemanticStyle;
    /** Icon to display before the label */
    icon?: React.ReactNode;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
    /** Additional CSS classes */
    className?: string;
    /** Click handler (makes tag interactive) */
    onClick?: () => void;
}
declare const Tag: React.FC<TagProps>;

/**
 * AlertBox Component
 *
 * Displays colored, icon-based alert messages.
 */

type AlertVariant = 'info' | 'success' | 'warning' | 'danger';
interface AlertBoxProps {
    variant?: AlertVariant;
    title?: string;
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
    actions?: React.ReactNode;
}
declare const AlertBox: React.FC<AlertBoxProps>;
declare const InfoAlert: React.FC<Omit<AlertBoxProps, 'variant'>>;
declare const SuccessAlert: React.FC<Omit<AlertBoxProps, 'variant'>>;
declare const WarningAlert: React.FC<Omit<AlertBoxProps, 'variant'>>;
declare const DangerAlert: React.FC<Omit<AlertBoxProps, 'variant'>>;

/**
 * Tooltip Component
 *
 * Renders content in a portal to avoid overflow issues.
 */

interface TooltipProps {
    children: React.ReactNode;
    content: React.ReactNode;
    position?: 'top' | 'bottom' | 'left' | 'right';
    delay?: number;
    className?: string;
}
declare const Tooltip: React.FC<TooltipProps>;

/**
 * Toast Component
 *
 * Container for displaying toast notifications.
 */

type ToastVariant = 'info' | 'success' | 'warning' | 'error';
interface ToastItem {
    id: string;
    message: string;
    variant?: ToastVariant;
    duration?: number;
}
interface ToastProps {
    toast: ToastItem;
    onDismiss: (id: string) => void;
}
declare const Toast: React.FC<ToastProps>;
interface ToastContainerProps {
    toasts: ToastItem[];
    onDismiss: (id: string) => void;
    position?: 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center';
}
declare const ToastContainer: React.FC<ToastContainerProps>;

/**
 * Modal Component
 *
 * Reusable modal dialog container.
 */

interface ModalProps {
    onClose: () => void;
    children: React.ReactNode;
    className?: string;
    overlayClassName?: string;
    fullScreenMobile?: boolean;
}
declare const Modal: React.FC<ModalProps>;

/**
 * ConfirmDialog Component
 *
 * A dumb confirmation dialog. State is managed externally.
 */

type ConfirmDialogVariant = 'info' | 'warning' | 'danger' | 'success';
interface ConfirmDialogProps {
    open: boolean;
    variant?: ConfirmDialogVariant;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
}
declare const ConfirmDialog: React.FC<ConfirmDialogProps>;

/**
 * PromptDialog Component
 *
 * A dumb prompt dialog with input field. State managed externally.
 */

interface PromptDialogProps {
    open: boolean;
    title: string;
    message: string;
    placeholder?: string;
    defaultValue?: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: (value: string) => void;
    onCancel: () => void;
}
declare const PromptDialog: React.FC<PromptDialogProps>;

/**
 * BaseCard Component
 *
 * A generic card shell with rounded corners and shadow.
 */

interface BaseCardProps {
    children: React.ReactNode;
    className?: string;
    active?: boolean;
    onClick?: () => void;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}
declare const BaseCard: React.FC<BaseCardProps>;

/**
 * StackCard Component
 *
 * An animated card for pile-style stacking layouts.
 */

interface StackCardProps {
    children: React.ReactNode;
    className?: string;
    rotation?: number;
    offsetX?: number;
    zIndex?: number;
    height?: number | string;
    isExpanded?: boolean;
    active?: boolean;
    onClick?: () => void;
}
declare const StackCard: React.FC<StackCardProps>;

/**
 * NavBar Component
 *
 * A horizontal navigation bar that accepts items as props.
 */

interface NavItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    href?: string;
}
interface NavBarProps {
    items: NavItem[];
    activeId?: string;
    onNavigate: (item: NavItem) => void;
    className?: string;
    orientation?: 'horizontal' | 'vertical';
}
declare const NavBar: React.FC<NavBarProps>;

/**
 * UserMenu Component
 *
 * A dropdown menu for user actions. Accepts user data and actions as props.
 */

interface UserMenuAction {
    id: string;
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
    variant?: 'default' | 'danger';
}
interface UserMenuProps {
    /** User display name */
    name: string;
    /** User email or subtitle */
    email?: string;
    /** Avatar URL (falls back to initials) */
    avatarUrl?: string;
    /** Menu action items */
    actions: UserMenuAction[];
    /** Optional stats to display */
    stats?: React.ReactNode;
    className?: string;
}
declare const UserMenu: React.FC<UserMenuProps>;

/**
 * Skeleton Component
 *
 * Loading placeholder with pulse animation.
 */

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
}
declare const Skeleton: React.FC<SkeletonProps>;

/**
 * Typography Tokens
 */
declare const fontFamily: {
    readonly sans: readonly ["Inter", "system-ui", "sans-serif"];
};
declare const fontSize: {
    readonly xs: "0.75rem";
    readonly sm: "0.875rem";
    readonly base: "1rem";
    readonly lg: "1.125rem";
    readonly xl: "1.25rem";
    readonly '2xl': "1.5rem";
    readonly '3xl': "1.875rem";
};
declare const fontWeight: {
    readonly normal: "400";
    readonly medium: "500";
    readonly semibold: "600";
    readonly bold: "700";
};

/**
 * Animation Tokens
 *
 * CSS keyframe definitions and animation utilities.
 */
declare const keyframes: {
    readonly shimmer: {
        readonly '0%': {
            readonly transform: "translateX(-100%)";
        };
        readonly '100%': {
            readonly transform: "translateX(100%)";
        };
    };
    readonly bounceSprng: {
        readonly '0%': {
            readonly transform: "scale(1)";
        };
        readonly '30%': {
            readonly transform: "scale(1.15)";
        };
        readonly '50%': {
            readonly transform: "scale(0.95)";
        };
        readonly '70%': {
            readonly transform: "scale(1.05)";
        };
        readonly '100%': {
            readonly transform: "scale(1)";
        };
    };
    readonly fadeIn: {
        readonly '0%': {
            readonly opacity: "0";
        };
        readonly '100%': {
            readonly opacity: "1";
        };
    };
    readonly slideUp: {
        readonly '0%': {
            readonly transform: "translateY(10px)";
            readonly opacity: "0";
        };
        readonly '100%': {
            readonly transform: "translateY(0)";
            readonly opacity: "1";
        };
    };
};
declare const animations: {
    readonly shimmer: "shimmer 1.5s ease-in-out";
    readonly bounceSpring: "bounceSpring 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
    readonly fadeIn: "fadeIn 0.2s ease-out";
    readonly slideUp: "slideUp 0.2s ease-out";
};
declare const motionVariants: {
    readonly fadeIn: {
        readonly initial: {
            readonly opacity: 0;
        };
        readonly animate: {
            readonly opacity: 1;
        };
        readonly exit: {
            readonly opacity: 0;
        };
    };
    readonly slideUp: {
        readonly initial: {
            readonly opacity: 0;
            readonly y: 10;
        };
        readonly animate: {
            readonly opacity: 1;
            readonly y: 0;
        };
        readonly exit: {
            readonly opacity: 0;
            readonly y: 10;
        };
    };
    readonly scale: {
        readonly initial: {
            readonly opacity: 0;
            readonly scale: 0.95;
        };
        readonly animate: {
            readonly opacity: 1;
            readonly scale: 1;
        };
        readonly exit: {
            readonly opacity: 0;
            readonly scale: 0.95;
        };
    };
};

export { AlertBox, type AlertBoxProps, type AlertVariant, BaseCard, type BaseCardProps, Button, type ButtonProps, type ButtonSize, type ButtonVariant, ConfirmDialog, type ConfirmDialogProps, type ConfirmDialogVariant, DangerAlert, FloatingButton, type FloatingButtonProps, InfoAlert, Input, type InputProps, Modal, type ModalProps, NavBar, type NavBarProps, type NavItem, PromptDialog, type PromptDialogProps, Select, type SelectOption, type SelectProps, type SemanticStyle, Skeleton, type SkeletonProps, Slider, type SliderProps, StackCard, type StackCardProps, SuccessAlert, Tag, type TagProps, Textarea, type TextareaProps, Toast, ToastContainer, type ToastContainerProps, type ToastItem, type ToastProps, type ToastVariant, Toggle, type ToggleProps, Tooltip, type TooltipProps, UserMenu, type UserMenuAction, type UserMenuProps, WarningAlert, animations, clay, colors, fontFamily, fontSize, fontWeight, getSemanticColors, keyframes, motionVariants, ocean, sage, semanticStyles };
