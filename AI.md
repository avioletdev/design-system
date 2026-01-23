# AI Guidance for @aviolet/design-system

This document provides instructions for AI agents on how to use correctly this design system.

## Core Principles

1.  **Strict Selection**: Use standalone components (e.g., `Input`, `Select`, `Button`) over raw HTML elements to maintain visual consistency.
2.  **Tokens First**: Never use hardcoded values for colors, spacing, or typography. Use the exported design tokens or Tailwind utility classes that correspond to them.
3.  **Composition**: Build complex UIs by composing basic layout and feedback components.

## Component Categories

### Inputs
- `Input`: Standard text/email/password input.
    - Use `variant="minimal"` for high-density layouts (e.g. timelines).
- `Select`: Dropdown selection.
- `Toggle`: Boolean switch.
- `Slider`: Range selection.
- `ResponsiveSlider`: Use for mobile-friendly range selection.
- `Search`: Specialized search input with icon.
- `TimeInput`: Specialized for hours/minutes.
- `NumberInput`: Specialized for numeric values with unit suffixes.

### Feedback
- `BreakdownBar`: Use to visualize a breakdown of a total value (e.g. time budgets).
- `Timer`: Visual countdown or stopwatch.
- `Badge`/`Tag`: Status indicators.
- `MetricBadge`: High-density metric display with icons (e.g. "15m").
- `AlertBox`: For notifications and feedback.

### Pile (Stack Layouts)
- `PileActivityCard`: Large card for activities and projects.
- `PileEventCard`: Card for scheduled events/appointments.
- `PileWinderCard`: Visualizes transitions (travel, prep, maintenance).
- `PileConnectorPath`: Renders a winding dotted line connecting cards in a stack.
- `PileSidebarLabel`: Side-aligned time and location indicators.
- `PileNowLine`: Visual indicator for the current time in the stack.
- `PileFooterCard`: Closing card for the daily stack.

### Layout
- `Section`: Boxed container with header.
- `Modal`: Base for dialogs.
- `DetailsPanel`: Flexible details layout with header, scrollable content, and footer.
- `MetadataGrid`: Displaying key-value pairs.
- `StackCard`: The base animated container for pile items.
- `ActionFooter`: Standardized button placement.

## Implementation Patterns

### Aesthetic Standards
- **Border Radius**: Use `rounded-2xl` (md) or `rounded-3xl` (lg) for cards and panels. Avoid extreme rounding unless specified.
- **Icon Mapping**: In `PileWinderCard`, use semantic keys like `drive/walking` for travel or `pack/coffee/focus` for prep to trigger appropriate icons.
- **Dumb Components**: Pile components should remain "dumb" (e.g. `PileWinderCard` sessions prop accepts pre-rendered React nodes).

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
