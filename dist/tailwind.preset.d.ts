import { Config } from 'tailwindcss';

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

declare const preset: Partial<Config>;

export { preset as default };
