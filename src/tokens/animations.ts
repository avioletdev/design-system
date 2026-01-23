/**
 * Animation Tokens
 * 
 * CSS keyframe definitions and animation utilities.
 */

export const keyframes = {
  shimmer: {
    '0%': { transform: 'translateX(-100%)' },
    '100%': { transform: 'translateX(100%)' },
  },
  bounceSprng: {
    '0%': { transform: 'scale(1)' },
    '30%': { transform: 'scale(1.15)' },
    '50%': { transform: 'scale(0.95)' },
    '70%': { transform: 'scale(1.05)' },
    '100%': { transform: 'scale(1)' },
  },
  fadeIn: {
    '0%': { opacity: '0' },
    '100%': { opacity: '1' },
  },
  slideUp: {
    '0%': { transform: 'translateY(10px)', opacity: '0' },
    '100%': { transform: 'translateY(0)', opacity: '1' },
  },
} as const;

export const animations = {
  shimmer: 'shimmer 1.5s ease-in-out',
  bounceSpring: 'bounceSpring 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  fadeIn: 'fadeIn 0.2s ease-out',
  slideUp: 'slideUp 0.2s ease-out',
} as const;

// Framer Motion variants for common patterns
export const motionVariants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slideUp: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 10 },
  },
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
} as const;
