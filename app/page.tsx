"use client";

import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  Checkbox,
  CheckboxGroup,
  DateInput,
  DatePicker,
  DateSegment,
  Dialog,
  DialogTrigger,
  FieldError,
  Form,
  Group,
  Heading,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  Modal,
  NumberField,
  Popover,
  Radio,
  RadioGroup,
  Select,
  SelectValue,
  Slider,
  SliderOutput,
  SliderThumb,
  SliderTrack,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TextArea,
  TextField,
} from "react-aria-components";
import { useState } from "react";

export default function ReactAriaShowcase() {
  const [selectedComponent, setSelectedComponent] = useState("button");

  const components = [
    // Actions
    { id: "button", label: "Button" },
    { id: "toggle-button", label: "Toggle Button" },
    { id: "file-trigger", label: "File Trigger" },
    
    // Form Inputs
    { id: "text-field", label: "Text Field" },
    { id: "search-field", label: "Search Field" },
    { id: "number-field", label: "Number Field" },
    { id: "date-picker", label: "Date Picker" },
    { id: "date-range-picker", label: "Date Range Picker" },
    { id: "time-field", label: "Time Field" },
    { id: "checkbox", label: "Checkbox" },
    { id: "radio", label: "Radio Group" },
    { id: "switch", label: "Switch" },
    { id: "slider", label: "Slider" },
    { id: "meter", label: "Meter" },
    { id: "progress-bar", label: "Progress Bar" },
    { id: "form", label: "Form" },
    
    // Selection
    { id: "select", label: "Select" },
    { id: "combo-box", label: "Combo Box" },
    { id: "listbox", label: "List Box" },
    { id: "tag-group", label: "Tag Group" },
    { id: "grid-list", label: "Grid List" },
    { id: "table", label: "Table" },
    { id: "tree", label: "Tree" },
    
    // Overlays
    { id: "dialog", label: "Dialog / Modal" },
    { id: "popover", label: "Popover" },
    { id: "tooltip", label: "Tooltip" },
    { id: "menu", label: "Menu" },
    { id: "context-menu", label: "Context Menu" },
    { id: "toast", label: "Toast" },
    
    // Navigation
    { id: "tabs", label: "Tabs" },
    { id: "breadcrumbs", label: "Breadcrumbs" },
    { id: "link", label: "Link" },
    { id: "disclosure", label: "Disclosure" },
    
    // Calendar
    { id: "calendar", label: "Calendar" },
    { id: "range-calendar", label: "Range Calendar" },
    
    // Color
    { id: "color-picker", label: "Color Picker" },
    
    // Drag & Drop
    { id: "drop-zone", label: "Drop Zone" },
  ];

  const renderComponent = () => {
    switch (selectedComponent) {
      case "button":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Button</h2>
            <p className="text-muted-foreground">A button allows a user to perform an action.</p>
            <div className="flex gap-4">
              <Button className="px-4 py-2 bg-stone-900 text-stone-50 rounded-md hover:bg-stone-800">Primary</Button>
              <Button className="px-4 py-2 border border-stone-300 rounded-md hover:bg-stone-100">Secondary</Button>
              <Button isDisabled className="px-4 py-2 bg-stone-200 text-stone-500 rounded-md cursor-not-allowed">Disabled</Button>
            </div>
          </div>
        );

      case "checkbox":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Checkbox</h2>
            <p className="text-muted-foreground">A checkbox allows a user to select multiple items.</p>
            <CheckboxGroup className="space-y-2">
              <Label>Select options</Label>
              <Checkbox value="option1" className="flex items-center gap-2">
                <div className="w-4 h-4 border border-stone-400 rounded flex items-center justify-center data-[selected]:bg-stone-900 data-[selected]:border-stone-900">
                  <svg className="w-3 h-3 text-white hidden data-[selected]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Option 1
              </Checkbox>
              <Checkbox value="option2" className="flex items-center gap-2">
                <div className="w-4 h-4 border border-stone-400 rounded flex items-center justify-center data-[selected]:bg-stone-900 data-[selected]:border-stone-900">
                  <svg className="w-3 h-3 text-white hidden data-[selected]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                Option 2
              </Checkbox>
            </CheckboxGroup>
          </div>
        );

      case "date-picker":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Date Picker</h2>
            <p className="text-muted-foreground">Combines a DateField and a Calendar popover.</p>
            <DatePicker className="space-y-2">
              <Label>Date</Label>
              <Group className="flex items-center gap-2">
                <DateInput className="flex items-center border border-stone-300 rounded-md px-3 py-2">
                  {(segment) => <DateSegment segment={segment} className="px-0.5 outline-none focus:bg-stone-200 rounded" />}
                </DateInput>
                <Button className="px-3 py-2 bg-stone-900 text-stone-50 rounded-md">Open Calendar</Button>
              </Group>
              <Popover className="bg-white border border-stone-200 rounded-lg p-4 mt-2">
                <Dialog>
                  <Calendar>
                    <header className="flex items-center justify-between mb-4">
                      <Button slot="previous">&#8249;</Button>
                      <Heading />
                      <Button slot="next">&#8250;</Button>
                    </header>
                    <CalendarGrid>
                      {(date) => <CalendarCell date={date} />}
                    </CalendarGrid>
                  </Calendar>
                </Dialog>
              </Popover>
              <FieldError className="text-red-600 text-sm" />
            </DatePicker>
          </div>
        );

      case "dialog":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Dialog</h2>
            <p className="text-muted-foreground">An overlay element which blocks interaction with elements outside it.</p>
            <DialogTrigger>
              <Button className="px-4 py-2 bg-stone-900 text-stone-50 rounded-md">Open Dialog</Button>
              <Modal className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <Dialog className="bg-white rounded-lg p-6 max-w-md w-full m-4">
                  {({ close }) => (
                    <div className="space-y-4">
                      <h2 className="text-lg font-semibold">Dialog Title</h2>
                      <p>This is a dialog with React Aria Components.</p>
                      <div className="flex justify-end gap-2">
                        <Button onPress={close} className="px-4 py-2 border border-stone-300 rounded-md">Cancel</Button>
                        <Button onPress={close} className="px-4 py-2 bg-stone-900 text-stone-50 rounded-md">Confirm</Button>
                      </div>
                    </div>
                  )}
                </Dialog>
              </Modal>
            </DialogTrigger>
          </div>
        );

      case "form":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Form</h2>
            <p className="text-muted-foreground">A form with validation and error handling.</p>
            <Form className="space-y-4 max-w-md">
              <TextField name="email" type="email" isRequired className="space-y-1">
                <Label>Email</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2" />
                <FieldError className="text-red-600 text-sm" />
              </TextField>
              
              <TextField name="password" type="password" isRequired className="space-y-1">
                <Label>Password</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2" />
                <FieldError className="text-red-600 text-sm" />
              </TextField>
              
              <Button type="submit" className="px-4 py-2 bg-stone-900 text-stone-50 rounded-md">Submit</Button>
            </Form>
          </div>
        );

      case "listbox":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">List Box</h2>
            <p className="text-muted-foreground">Displays a list of options and allows selection.</p>
            <ListBox selectionMode="multiple" className="border border-stone-200 rounded-md max-w-xs">
              <ListBoxItem className="px-4 py-2 cursor-pointer hover:bg-stone-100 data-[selected]:bg-stone-900 data-[selected]:text-white">
                Item 1
              </ListBoxItem>
              <ListBoxItem className="px-4 py-2 cursor-pointer hover:bg-stone-100 data-[selected]:bg-stone-900 data-[selected]:text-white">
                Item 2
              </ListBoxItem>
              <ListBoxItem className="px-4 py-2 cursor-pointer hover:bg-stone-100 data-[selected]:bg-stone-900 data-[selected]:text-white">
                Item 3
              </ListBoxItem>
            </ListBox>
          </div>
        );

      case "number-field":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Number Field</h2>
            <p className="text-muted-foreground">Allows a user to enter a number with stepper buttons.</p>
            <NumberField className="space-y-1 max-w-xs">
              <Label>Quantity</Label>
              <Group className="flex items-center border border-stone-300 rounded-md">
                <Button slot="decrement" className="px-3 py-2 border-r border-stone-300 hover:bg-stone-100">-</Button>
                <Input className="flex-1 px-3 py-2 text-center outline-none" />
                <Button slot="increment" className="px-3 py-2 border-l border-stone-300 hover:bg-stone-100">+</Button>
              </Group>
            </NumberField>
          </div>
        );

      case "radio":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Radio Group</h2>
            <p className="text-muted-foreground">Allows a user to select a single item from mutually exclusive options.</p>
            <RadioGroup className="space-y-2">
              <Label>Select an option</Label>
              <Radio value="option1" className="flex items-center gap-2 cursor-pointer">
                <div className="w-4 h-4 rounded-full border-2 border-stone-400 flex items-center justify-center data-[selected]:border-stone-900">
                  <div className="w-2 h-2 rounded-full bg-stone-900 hidden data-[selected]:block" />
                </div>
                Option 1
              </Radio>
              <Radio value="option2" className="flex items-center gap-2 cursor-pointer">
                <div className="w-4 h-4 rounded-full border-2 border-stone-400 flex items-center justify-center data-[selected]:border-stone-900">
                  <div className="w-2 h-2 rounded-full bg-stone-900 hidden data-[selected]:block" />
                </div>
                Option 2
              </Radio>
            </RadioGroup>
          </div>
        );

      case "select":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Select</h2>
            <p className="text-muted-foreground">Displays a collapsible list of options.</p>
            <Select className="space-y-1 max-w-xs">
              <Label>Favorite fruit</Label>
              <Button className="flex items-center justify-between w-full border border-stone-300 rounded-md px-3 py-2">
                <SelectValue />
                <span aria-hidden="true">▼</span>
              </Button>
              <Popover className="bg-white border border-stone-200 rounded-md mt-1 min-w-[200px]">
                <ListBox>
                  <ListBoxItem className="px-3 py-2 cursor-pointer hover:bg-stone-100">Apple</ListBoxItem>
                  <ListBoxItem className="px-3 py-2 cursor-pointer hover:bg-stone-100">Banana</ListBoxItem>
                  <ListBoxItem className="px-3 py-2 cursor-pointer hover:bg-stone-100">Cherry</ListBoxItem>
                </ListBox>
              </Popover>
            </Select>
          </div>
        );

      case "slider":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Slider</h2>
            <p className="text-muted-foreground">Allows a user to select one or more values within a range.</p>
            <Slider defaultValue={50} className="max-w-xs">
              <div className="flex items-center justify-between mb-2">
                <Label>Volume</Label>
                <SliderOutput />
              </div>
              <SliderTrack className="relative h-2 bg-stone-200 rounded-full">
                <SliderThumb className="w-4 h-4 bg-stone-900 rounded-full cursor-grab active:cursor-grabbing absolute top-1/2 -translate-y-1/2 -translate-x-1/2" />
              </SliderTrack>
            </Slider>
          </div>
        );

      case "switch":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Switch</h2>
            <p className="text-muted-foreground">Allows a user to turn a setting on or off.</p>
            <Switch className="flex items-center gap-3 cursor-pointer">
              <div className="w-11 h-6 bg-stone-300 rounded-full relative transition-colors data-[selected]:bg-stone-900">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 transition-transform data-[selected]:translate-x-5" />
              </div>
              Airplane Mode
            </Switch>
          </div>
        );

      case "tabs":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Tabs</h2>
            <p className="text-muted-foreground">Organizes content into multiple sections.</p>
            <Tabs>
              <TabList className="flex border-b border-stone-200">
                <Tab className="px-4 py-2 cursor-pointer border-b-2 border-transparent hover:border-stone-300 data-[selected]:border-stone-900">Account</Tab>
                <Tab className="px-4 py-2 cursor-pointer border-b-2 border-transparent hover:border-stone-300 data-[selected]:border-stone-900">Settings</Tab>
                <Tab className="px-4 py-2 cursor-pointer border-b-2 border-transparent hover:border-stone-300 data-[selected]:border-stone-900">Security</Tab>
              </TabList>
              <TabPanel className="p-4">
                <h3 className="font-semibold">Account Settings</h3>
                <p>Manage your account details here.</p>
              </TabPanel>
              <TabPanel className="p-4">
                <h3 className="font-semibold">General Settings</h3>
                <p>Configure your preferences.</p>
              </TabPanel>
              <TabPanel className="p-4">
                <h3 className="font-semibold">Security Settings</h3>
                <p>Update your security preferences.</p>
              </TabPanel>
            </Tabs>
          </div>
        );

      case "text-field":
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Text Field</h2>
            <p className="text-muted-foreground">Allows a user to enter plain text.</p>
            <div className="space-y-4 max-w-md">
              <TextField className="space-y-1">
                <Label>Name</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2" placeholder="Enter your name" />
              </TextField>
              
              <TextField type="email" isRequired className="space-y-1">
                <Label>Email</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2" placeholder="Enter your email" />
                <Text className="text-sm text-stone-500" slot="description">We will never share your email.</Text>
              </TextField>
              
              <TextField isDisabled className="space-y-1">
                <Label>Disabled Field</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2 bg-stone-100" value="Cannot edit this" />
              </TextField>
            </div>
          </div>
        );

      default:
        return <div>Select a component from the sidebar</div>;
    }
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-stone-50 p-4">
        <div className="mb-4 text-xs font-semibold text-stone-500 uppercase tracking-wider">Components</div>
        <nav className="space-y-1">
          {components.map((component) => (
            <button
              key={component.id}
              onClick={() => setSelectedComponent(component.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                selectedComponent === component.id
                  ? "bg-stone-900 text-stone-50"
                  : "hover:bg-stone-200"
              }`}
            >
              {component.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="border-b px-6 py-4">
          <h1 className="text-lg font-semibold">React Aria Components</h1>
        </header>

        <div className="flex-1 p-6">
          <div className="max-w-2xl">
            {renderComponent()}
          </div>
        </div>
      </main>
    </div>
  );
}
