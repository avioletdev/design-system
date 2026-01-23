/**
 * Design System Color Tokens
 * 
 * Centralized color palette for the Mind-Full design system.
 * These are the core semantic colors used throughout the UI.
 */

// Core brand/accent palettes (from tailwind.config.js)
export const ocean = {
  50: '#f0f9ff',
  100: '#e0f2fe',
  200: '#bae6fd',
  300: '#7dd3fc',
  400: '#38bdf8',
  500: '#0ea5e9',
  600: '#0284c7',
} as const;

export const sage = {
  100: '#f1f8f1',
  200: '#dbeedb',
  300: '#bce0bc',
  400: '#94ce94',
  500: '#6ebd6e',
} as const;

export const clay = {
  100: '#f9f1f0',
  500: '#d97777',
} as const;

// Semantic style mappings (from domain/constants.ts STYLES)
export const semanticStyles = {
  stone: { bg: 'bg-stone-100', text: 'text-stone-800', border: 'border-stone-500' },
  fuchsia: { bg: 'bg-fuchsia-50', text: 'text-fuchsia-800', border: 'border-fuchsia-500' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-800', border: 'border-rose-500' },
  blue: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-500' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-500' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-500' },
  indigo: { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-500' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-500' },
  cyan: { bg: 'bg-cyan-50', text: 'text-cyan-800', border: 'border-cyan-500' },
  violet: { bg: 'bg-violet-100', text: 'text-violet-800', border: 'border-violet-500' },
  slate: { bg: 'bg-slate-100', text: 'text-slate-800', border: 'border-slate-500' },
  yellow: { bg: 'bg-yellow-50', text: 'text-yellow-800', border: 'border-yellow-500' },
} as const;

export type SemanticStyle = keyof typeof semanticStyles;

/**
 * Get Tailwind classes for a semantic style.
 */
export const getSemanticColors = (style: SemanticStyle) => semanticStyles[style];

// Combined colors for Tailwind preset
export const colors = {
  ocean,
  sage,
  clay,
} as const;
