import { clsx } from 'clsx';
import type { ReactNode } from 'react';

export type PillVariant = 'default' | 'doi' | 'figure' | 'citation' | 'term';

export interface ReferencePillProps {
  children: ReactNode;
  variant?: PillVariant;
  theme: 'light' | 'dark' | 'sepia' | 'contrast';
  href?: string;
  onClick?: () => void;
  fontSize?: string;
  title?: string;
}

const variantStyles = {
  default: {
    light: 'bg-gray-100 text-gray-500 border-gray-200',
    dark: 'bg-white/10 text-blue-200 border-white/10',
    sepia: 'bg-amber-100/50 text-amber-700 border-amber-200',
    contrast: 'bg-white/10 text-white border-white/20',
  },
  doi: {
    light: 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100',
    dark: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/30',
    sepia: 'bg-emerald-100/50 text-emerald-700 border-emerald-300 hover:bg-emerald-200/50',
    contrast: 'bg-emerald-500/30 text-emerald-200 border-emerald-400/40 hover:bg-emerald-500/40',
  },
  figure: {
    light: 'bg-purple-50 text-purple-600 border-purple-200',
    dark: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    sepia: 'bg-purple-100/50 text-purple-700 border-purple-300',
    contrast: 'bg-purple-500/30 text-purple-200 border-purple-400/40',
  },
  citation: {
    light: 'bg-blue-50 text-blue-600 border-blue-200',
    dark: 'bg-blue-500/20 text-blue-200 border-blue-500/30',
    sepia: 'bg-blue-100/50 text-blue-700 border-blue-300',
    contrast: 'bg-blue-500/30 text-blue-200 border-blue-400/40',
  },
  term: {
    light: 'bg-indigo-50 text-indigo-600 border-indigo-200 hover:bg-indigo-100',
    dark: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/30',
    sepia: 'bg-indigo-100/50 text-indigo-700 border-indigo-300 hover:bg-indigo-200/50',
    contrast: 'bg-indigo-500/30 text-indigo-200 border-indigo-400/40 hover:bg-indigo-500/40',
  },
};

/**
 * ReferencePill Component
 * 
 * A specialized pill for technical references, citations, and metadata.
 * Supports multiple themes (light, dark, sepia, contrast) and variants.
 */
export function ReferencePill({
  children,
  variant = 'default',
  theme,
  href,
  onClick,
  fontSize = '12px',
  title,
}: ReferencePillProps) {
  const baseClasses = clsx(
    'px-3 py-1 rounded-full font-mono border transition-all',
    'opacity-80 hover:opacity-100 hover:scale-105',
    variantStyles[variant][theme]
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={clsx(baseClasses, 'hover:underline')}
        style={{ fontSize }}
        title={title}
      >
        {children}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={baseClasses}
        style={{ fontSize }}
        title={title}
      >
        {children}
      </button>
    );
  }

  return (
    <span
      className={baseClasses}
      style={{ fontSize }}
      title={title}
    >
      {children}
    </span>
  );
}
