# @aviolet/design-system

A reusable design system package for Mind-Full applications.

## Installation

This is an internal package installed directly from Git:

```bash
npm install git+https://github.com/avioletdev/design-system.git
```

For a specific branch or tag:

```bash
npm install git+https://github.com/avioletdev/design-system.git#main
npm install git+https://github.com/avioletdev/design-system.git#v1.0.0
```

For local development, you can link directly:

```bash
npm install file:../design-system
```

## Usage

### Components

```tsx
import { 
  Button, 
  Modal, 
  Input, 
  Select, 
  Toggle,
  Tag,
  AlertBox,
  Tooltip,
  BaseCard,
  NavBar,
} from '@aviolet/design-system';

// Button with variants
<Button variant="primary" onClick={handleClick}>
  Save
</Button>

// Input with validation
<Input 
  label="Email" 
  required 
  validate={(v) => v.includes('@') ? undefined : 'Invalid email'} 
/>

// Tag with semantic color
<Tag color="emerald" icon={<CheckIcon />}>
  Completed
</Tag>
```

### Tokens

```tsx
import { 
  colors, 
  semanticStyles, 
  getSemanticColors 
} from '@aviolet/design-system';

// Access color values
const primaryBlue = colors.ocean[500];

// Get semantic styles for a category
const style = getSemanticColors('emerald');
// { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-500' }
```

### Tailwind Integration

In your `tailwind.config.js`:

```js
import designPreset from '@aviolet/design-system/tailwind-preset';

export default {
  presets: [designPreset],
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@aviolet/design-system/dist/**/*.js',
  ],
};
```

### Base Styles

In your main CSS file:

```css
@import '@aviolet/design-system/styles';
```

## Components

### Buttons
- `Button` - Primary button with variants (primary, secondary, danger, ghost, save, cancel, success)
- `FloatingButton` - Floating action button

### Inputs
- `Input` - Text input with label and validation
- `Select` - Dropdown select
- `Toggle` - Switch toggle (standard and icon mode)
- `Textarea` - Multi-line text input
- `Slider` - Range input
- `Tag` - Colored badge/label

### Feedback
- `AlertBox` - Alert messages (info, success, warning, danger)
- `Tooltip` - Hover tooltips
- `Toast` / `ToastContainer` - Toast notifications

### Layout
- `Modal` - Dialog container
- `ConfirmDialog` - Confirmation prompt
- `PromptDialog` - Input prompt

### Cards
- `BaseCard` - Generic card shell
- `StackCard` - Animated pile-style card

### Navigation
- `NavBar` - Horizontal/vertical navigation
- `UserMenu` - User dropdown menu

### Skeletons
- `Skeleton` - Loading placeholder

## Development

```bash
# Build
npm run build

# Watch mode
npm run dev

# Type check
npm run typecheck
```
