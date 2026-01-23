# AI Guidance for @aviolet/design-system

This document provides instructions for AI agents on how to use correctly this design system.

## Core Principles

1.  **Strict Selection**: Use standalone components (e.g., `Input`, `Select`, `Button`) over raw HTML elements to maintain visual consistency.
2.  **Tokens First**: Never use hardcoded values for colors, spacing, or typography. Use the exported design tokens or Tailwind utility classes that correspond to them.
3.  **Composition**: Build complex UIs by composing basic layout and feedback components.

## Component Categories

### Inputs
- `Input`: Standard text/email/password input.
- `Select`: Dropdown selection.
- `Toggle`: Boolean switch.
- `Slider`: Range selection.
- `ResponsiveSlider`: Use for mobile-friendly range selection.
- `Search`: Specialized search input with icon.
- `TimeInput`: Specialized for hours/minutes.
- `NumberInput`: Specialized for numeric values with unit suffixes.

### Feedback
- `BreakdownBar`: Use to visualize a breakdown of a total value (e.g., time budgets, file sizes).
- `Timer`: Visual countdown or stopwatch.
- `Badge`/`Tag`: Status indicators.
- `AlertBox`: For notifications and feedback.

### Layout
- `Section`: Boxed container with header.
- `Modal`: Base for dialogs.
- `MetadataGrid`: Displaying key-value pairs.
- `ActionFooter`: Standardized button placement at the bottom of views.

## Implementation Patterns

### Consistent Spacing
Use Tailwind scale for margins and padding (e.g., `p-4`, `mb-2`).

### Conditional Rendering
Use the `clsx` utility (exported as `clsx`) for combining classes conditionally.

```tsx
import { clsx } from 'clsx';
// ...
<div className={clsx("base-class", isActive && "active-class")} />
```

### Type Safety
All components export their prop types (e.g., `type InputProps`). Always use them for better IDE support and verification.
