# CLAWD React Aria Template

**Base template for Coder agent projects using React Aria Components.**

This is a Next.js 15 starter with React Aria Components, Tailwind CSS v4, and TypeScript — built for accessible, adaptive UI development.

## Stack

- **Next.js 15** - App router, React 19
- **React Aria Components** - Accessible, adaptive components from Adobe
- **Tailwind CSS v4** - Utility-first styling
- **TypeScript** - Type safety

## Why React Aria?

React Aria provides:
- **Accessibility first** - Full keyboard navigation, screen reader support, ARIA attributes
- **Adaptive interactions** - Works with mouse, touch, keyboard, and screen readers
- **Customizable styling** - No default styles, bring your own CSS
- **Production tested** - Used by Adobe Spectrum, battle-tested at scale

## Components Included

### Forms
- Button, ToggleButton, ToggleButtonGroup
- TextField, NumberField, SearchField
- Checkbox, CheckboxGroup, RadioGroup
- Switch, Slider
- DateField, DatePicker, DateRangePicker, TimeField
- Form (with validation)

### Selection
- Select, ComboBox, Autocomplete
- ListBox, TagGroup
- GridList, Table, Tree

### Overlays
- Dialog, Modal, Popover
- Tooltip, Menu
- Toast

### Navigation
- Tabs, Breadcrumbs, Link
- Disclosure, DisclosureGroup

### Other
- Calendar, RangeCalendar
- ColorPicker, ColorArea, ColorField, ColorSlider, ColorSwatch
- ProgressBar, Meter
- Virtualizer, DropZone

## Usage

### 1. Clone for new project

```bash
git clone https://github.com/tomasclawdbot/clawd-aria-template.git new-project
cd new-project
npm install
```

### 2. Read the docs

- `CLAWD_RULES.md` - Mandatory constraints
- `REACT_ARIA.md` - Component documentation

### 3. Build and deploy

```bash
npm run dev      # Development
npm run build    # Production
vercel --prod    # Deploy
```

## Example Usage

```tsx
import { Button, Dialog, DialogTrigger, Modal } from 'react-aria-components';

<DialogTrigger>
  <Button>Open</Button>
  <Modal>
    <Dialog>Content</Dialog>
  </Modal>
</DialogTrigger>
```

## Styling

React Aria Components expose states via data attributes:

```css
/* Target selected state */
[data-selected] { }

/* Target disabled state */
[data-disabled] { }

/* Target focus visible */
[data-focus-visible] { }
```

---

*Template version: 1.0.0*
