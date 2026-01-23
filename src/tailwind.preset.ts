/**
 * Tailwind CSS Preset for Mind-Full Design System
 * 
 * Usage in consuming app's tailwind.config.js:
 * ```
 * import designPreset from '@aviolet/design-system/tailwind-preset';
 * 
 * export default {
 *   presets: [designPreset],
 *   content: [...],
 * }
 * ```
 */

import type { Config } from 'tailwindcss';
import { colors } from './tokens/colors';
import { fontFamily } from './tokens/typography';

const preset: Partial<Config> = {
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: fontFamily.sans,
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'bounce-spring': {
          '0%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.15)' },
          '50%': { transform: 'scale(0.95)' },
          '70%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.5s ease-in-out',
        'bounce-spring': 'bounce-spring 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
};

export default preset;
