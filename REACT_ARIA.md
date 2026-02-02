# React Aria Components Skill

Documentation and guidance for building accessible UI components with React Aria.

## Installation

```bash
npm install react-aria-components
```

## Core Components

### Buttons & Actions
- **Button** - A button allows a user to perform an action, with mouse, touch, and keyboard interactions.
- **ToggleButton** - A toggle button allows a user to toggle a selection on or off.
- **ToggleButtonGroup** - A toggle button group allows a user to toggle multiple options.
- **FileTrigger** - Allows a user to access the file system.

### Forms & Inputs
- **TextField** - A text field allows a user to enter a plain text value.
- **NumberField** - A number field allows a user to enter a number.
- **DateField** - A date field allows users to enter and edit date and time values.
- **DatePicker** - Combines a DateField and a Calendar popover.
- **DateRangePicker** - Combines two DateFields and a RangeCalendar popover.
- **TimeField** - Allows users to enter and edit time values.
- **Checkbox** - A checkbox allows a user to select multiple items.
- **CheckboxGroup** - Allows users to select one or more items from a list.
- **RadioGroup** - Allows a user to select a single item from mutually exclusive options.
- **SearchField** - A search field allows a user to enter and clear a search query.
- **Switch** - A switch allows a user to turn a setting on or off.
- **Slider** - A slider allows a user to select one or more values within a range.
- **Meter** - A meter represents a quantity within a known range.
- **ProgressBar** - Progress bars show either determinate or indeterminate progress.

### Selection & Lists
- **ListBox** - Displays a list of options and allows selection.
- **ComboBox** - Combines a text input with a listbox for filtering options.
- **Select** - Displays a collapsible list of options.
- **Autocomplete** - Allows users to search or filter a list of suggestions.
- **TagGroup** - A focusable list of labels, categories, keywords, or filters.
- **GridList** - Displays a list of interactive items with keyboard navigation.
- **Table** - Displays data in rows and columns with keyboard navigation.
- **Tree** - Provides navigation of nested hierarchical information.

### Overlays
- **Dialog** - An overlay element which blocks interaction with elements outside it.
- **Modal** - A modal is an overlay element which blocks interaction.
- **Popover** - An overlay element positioned relative to a trigger.
- **Tooltip** - Displays a description of an element on hover or focus.
- **Menu** - Displays a list of actions or options.
- **ContextMenu** - Displays a menu on right-click.
- **Toast** - Displays brief, non-intrusive notifications.

### Navigation
- **Tabs** - Organizes content into multiple sections.
- **Breadcrumbs** - Displays a hierarchy of links to the current page.
- **Link** - Allows a user to navigate to another page or resource.
- **Disclosure** - A collapsible section of content.
- **DisclosureGroup** - Manages multiple disclosures.

### Layout & Structure
- **Calendar** - Displays one or more date grids for date selection.
- **RangeCalendar** - Displays a grid of days for selecting a date range.
- **Separator** - A visual divider between two groups of content.
- **Group** - Represents a set of related UI controls.
- **Toolbar** - A container for a set of interactive controls.
- **ScrollArea** - A scrollable container.
- **Virtualizer** - Renders a scrollable collection using customizable layouts.

### Color Pickers
- **ColorPicker** - Synchronizes a color value between multiple components.
- **ColorArea** - Allows users to adjust two channels of a color value.
- **ColorField** - Allows users to edit a hex color or channel value.
- **ColorSlider** - Allows users to adjust an individual channel of a color.
- **ColorSwatch** - Displays a preview of a selected color.
- **ColorSwatchPicker** - Displays a list of color swatches.
- **ColorWheel** - Allows users to adjust the hue on a circular track.

### Drag & Drop
- **DropZone** - An area into which objects can be dragged and dropped.

## Key Principles

### Accessibility First
- All components handle keyboard navigation, focus management, and ARIA attributes automatically.
- Support for screen readers and assistive technologies is built-in.

### Adaptive Interactions
- Components adapt to the user's input method (mouse, touch, keyboard, screen reader).
- Press events work consistently across all devices.

### Customizable Styling
- React Aria does not include any styles by default.
- Use any styling solution (CSS, Tailwind, CSS-in-JS).
- Components expose states via data attributes for styling.

### Compositional API
- Build complex components by composing simpler ones.
- Use contexts and slots to create custom patterns.
- Mix and match with the lower-level Hook-based API.

## Common Patterns

### Form Integration
```tsx
import { Form, TextField, Label, Input, Button } from 'react-aria-components';

<Form>
  <TextField name="email" type="email" isRequired>
    <Label>Email</Label>
    <Input />
  </TextField>
  <Button type="submit">Submit</Button>
</Form>
```

### Selection
```tsx
import { ListBox, Item } from 'react-aria-components';

<ListBox selectionMode="multiple">
  <Item>Item 1</Item>
  <Item>Item 2</Item>
  <Item>Item 3</Item>
</ListBox>
```

### Dialog
```tsx
import { Dialog, DialogTrigger, Button, Modal } from 'react-aria-components';

<DialogTrigger>
  <Button>Open Dialog</Button>
  <Modal>
    <Dialog>
      <h2>Dialog Title</h2>
      <p>Dialog content goes here.</p>
    </Dialog>
  </Modal>
</DialogTrigger>
```

## Testing

React Aria provides test utilities for simulating user interactions:

```tsx
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// Components work with standard testing libraries
// Use user-event for realistic interactions
```

## Resources

- [React Aria Documentation](https://react-spectrum.adobe.com/react-aria/)
- [GitHub Repository](https://github.com/adobe/react-spectrum)
- [Tailwind CSS Plugin](https://react-spectrum.adobe.com/react-aria-tailwind-plugin.html)
