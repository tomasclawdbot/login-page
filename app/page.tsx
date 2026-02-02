"use client";

import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridHeader,
  CalendarGridBody,
  CalendarHeaderCell,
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
  TextField,
} from "react-aria-components";
import { useState } from "react";

export default function ReactAriaShowcase() {
  const [selectedComponent, setSelectedComponent] = useState("button");

  const components = [
    { id: "button", label: "Button" },
    { id: "checkbox", label: "Checkbox" },
    { id: "date-picker", label: "Date Picker" },
    { id: "dialog", label: "Dialog" },
    { id: "form", label: "Form" },
    { id: "listbox", label: "List Box" },
    { id: "number-field", label: "Number Field" },
    { id: "radio", label: "Radio Group" },
    { id: "select", label: "Select" },
    { id: "slider", label: "Slider" },
    { id: "switch", label: "Switch" },
    { id: "tabs", label: "Tabs" },
    { id: "text-field", label: "Text Field" },
  ];

  const renderComponent = () => {
    switch (selectedComponent) {
      case "button":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Button</h2>
              <p className="text-stone-600">A button allows a user to perform an action.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800 pressed:bg-stone-700 outline-none focus-visible:ring-2 focus-visible:ring-stone-400">
                Primary
              </Button>
              <Button className="px-4 py-2 border border-stone-300 rounded-md hover:bg-stone-100 pressed:bg-stone-200 outline-none focus-visible:ring-2 focus-visible:ring-stone-400">
                Secondary
              </Button>
              <Button isDisabled className="px-4 py-2 bg-stone-200 text-stone-500 rounded-md cursor-not-allowed">
                Disabled
              </Button>
            </div>
          </div>
        );

      case "checkbox":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Checkbox</h2>
              <p className="text-stone-600">A checkbox allows a user to select multiple items.</p>
            </div>
            <CheckboxGroup className="space-y-3">
              <Label className="text-sm font-medium">Select options</Label>
              <Checkbox value="option1" className="group flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 border-2 border-stone-400 rounded flex items-center justify-center transition-colors group-data-[selected]:bg-stone-900 group-data-[selected]:border-stone-900">
                  <svg className="w-3.5 h-3.5 text-white opacity-0 group-data-[selected]:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Option 1</span>
              </Checkbox>
              <Checkbox value="option2" className="group flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 border-2 border-stone-400 rounded flex items-center justify-center transition-colors group-data-[selected]:bg-stone-900 group-data-[selected]:border-stone-900">
                  <svg className="w-3.5 h-3.5 text-white opacity-0 group-data-[selected]:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Option 2</span>
              </Checkbox>
            </CheckboxGroup>
          </div>
        );

      case "date-picker":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Date Picker</h2>
              <p className="text-stone-600">Combines a DateField and a Calendar popover.</p>
            </div>
            <DatePicker className="space-y-2 max-w-xs">
              <Label className="text-sm font-medium">Date</Label>
              <Group className="flex items-center gap-2">
                <DateInput className="flex items-center border border-stone-300 rounded-md px-3 py-2 bg-white">
                  {(segment) => <DateSegment segment={segment} className="px-0.5 outline-none focus:bg-stone-200 rounded data-[literal]:px-0" />}
                </DateInput>
                <Button className="px-3 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">
                  Calendar
                </Button>
              </Group>
              <Popover className="bg-white border border-stone-200 rounded-lg p-4 mt-2">
                <Dialog>
                  <Calendar className="space-y-4">
                    <header className="flex items-center justify-between">
                      <Button slot="previous" className="p-1 hover:bg-stone-100 rounded">&#8249;</Button>
                      <Heading />
                      <Button slot="next" className="p-1 hover:bg-stone-100 rounded">&#8250;</Button>
                    </header>
                    <CalendarGrid>
                      {(date) => <CalendarCell date={date} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-100 cursor-pointer data-[selected]:bg-stone-900 data-[selected]:text-white" />}
                    </CalendarGrid>
                  </Calendar>
                </Dialog>
              </Popover>
            </DatePicker>
          </div>
        );

      case "dialog":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Dialog</h2>
              <p className="text-stone-600">An overlay element which blocks interaction with elements outside it.</p>
            </div>
            <DialogTrigger>
              <Button className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">
                Open Dialog
              </Button>
              <Modal className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 entering:animate-in entering:fade-in exiting:animate-out exiting:fade-out">
                <Dialog className="bg-white rounded-lg p-6 max-w-md w-full m-4 entering:animate-in entering:zoom-in-95">
                  {({ close }) => (
                    <div className="space-y-4">
                      <h2 className="text-lg font-semibold">Dialog Title</h2>
                      <p className="text-stone-600">This is a dialog with React Aria Components.</p>
                      <div className="flex justify-end gap-2">
                        <Button onPress={close} className="px-4 py-2 border border-stone-300 rounded-md hover:bg-stone-100">
                          Cancel
                        </Button>
                        <Button onPress={close} className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">
                          Confirm
                        </Button>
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
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Form</h2>
              <p className="text-stone-600">A form with validation and error handling.</p>
            </div>
            <Form className="space-y-4 max-w-md">
              <TextField name="email" type="email" isRequired className="space-y-1">
                <Label className="text-sm font-medium">Email</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2 outline-none focus:border-stone-900" />
                <FieldError className="text-red-600 text-sm" />
              </TextField>
              
              <TextField name="password" type="password" isRequired className="space-y-1">
                <Label className="text-sm font-medium">Password</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2 outline-none focus:border-stone-900" />
                <FieldError className="text-red-600 text-sm" />
              </TextField>
              
              <Button type="submit" className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">
                Submit
              </Button>
            </Form>
          </div>
        );

      case "listbox":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">List Box</h2>
              <p className="text-stone-600">Displays a list of options and allows selection.</p>
            </div>
            <ListBox selectionMode="multiple" className="border border-stone-200 rounded-md max-w-xs overflow-hidden">
              <ListBoxItem className="px-4 py-3 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100 data-[selected]:bg-stone-900 data-[selected]:text-white">
                Item 1
              </ListBoxItem>
              <ListBoxItem className="px-4 py-3 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100 data-[selected]:bg-stone-900 data-[selected]:text-white">
                Item 2
              </ListBoxItem>
              <ListBoxItem className="px-4 py-3 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100 data-[selected]:bg-stone-900 data-[selected]:text-white">
                Item 3
              </ListBoxItem>
            </ListBox>
          </div>
        );

      case "number-field":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Number Field</h2>
              <p className="text-stone-600">Allows a user to enter a number with stepper buttons.</p>
            </div>
            <NumberField className="space-y-1 max-w-xs">
              <Label className="text-sm font-medium">Quantity</Label>
              <Group className="flex items-center border border-stone-300 rounded-md overflow-hidden">
                <Button slot="decrement" className="px-4 py-2 border-r border-stone-300 hover:bg-stone-100 pressed:bg-stone-200 outline-none">-</Button>
                <Input className="flex-1 px-3 py-2 text-center outline-none" />
                <Button slot="increment" className="px-4 py-2 border-l border-stone-300 hover:bg-stone-100 pressed:bg-stone-200 outline-none">+</Button>
              </Group>
            </NumberField>
          </div>
        );

      case "radio":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Radio Group</h2>
              <p className="text-stone-600">Allows a user to select a single item from mutually exclusive options.</p>
            </div>
            <RadioGroup className="space-y-3">
              <Label className="text-sm font-medium">Select an option</Label>
              <Radio value="option1" className="group flex items-center gap-3 cursor-pointer outline-none">
                <div className="w-5 h-5 rounded-full border-2 border-stone-400 flex items-center justify-center transition-colors group-data-[selected]:border-stone-900">
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-900 opacity-0 group-data-[selected]:opacity-100 transition-opacity" />
                </div>
                <span>Option 1</span>
              </Radio>
              <Radio value="option2" className="group flex items-center gap-3 cursor-pointer outline-none">
                <div className="w-5 h-5 rounded-full border-2 border-stone-400 flex items-center justify-center transition-colors group-data-[selected]:border-stone-900">
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-900 opacity-0 group-data-[selected]:opacity-100 transition-opacity" />
                </div>
                <span>Option 2</span>
              </Radio>
            </RadioGroup>
          </div>
        );

      case "select":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Select</h2>
              <p className="text-stone-600">Displays a collapsible list of options.</p>
            </div>
            <Select className="space-y-1 max-w-xs">
              <Label className="text-sm font-medium">Favorite fruit</Label>
              <Button className="flex items-center justify-between w-full border border-stone-300 rounded-md px-3 py-2 bg-white hover:bg-stone-50 outline-none focus:border-stone-900">
                <SelectValue />
                <span aria-hidden="true">▼</span>
              </Button>
              <Popover className="bg-white border border-stone-200 rounded-md mt-1 min-w-[200px]">
                <ListBox>
                  <ListBoxItem className="px-3 py-2 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100">Apple</ListBoxItem>
                  <ListBoxItem className="px-3 py-2 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100">Banana</ListBoxItem>
                  <ListBoxItem className="px-3 py-2 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100">Cherry</ListBoxItem>
                </ListBox>
              </Popover>
            </Select>
          </div>
        );

      case "slider":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Slider</h2>
              <p className="text-stone-600">Allows a user to select one or more values within a range.</p>
            </div>
            <Slider defaultValue={50} className="max-w-xs">
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium">Volume</Label>
                <SliderOutput />
              </div>
              <SliderTrack className="relative h-2 bg-stone-200 rounded-full">
                <SliderThumb className="w-5 h-5 bg-stone-900 rounded-full cursor-grab active:cursor-grabbing absolute top-1/2 -translate-y-1/2 -translate-x-1/2 outline-none focus-visible:ring-2 focus-visible:ring-stone-400" />
              </SliderTrack>
            </Slider>
          </div>
        );

      case "switch":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Switch</h2>
              <p className="text-stone-600">Allows a user to turn a setting on or off.</p>
            </div>
            <Switch className="group flex items-center gap-3 cursor-pointer">
              <div className="w-11 h-6 bg-stone-300 rounded-full relative transition-colors group-data-[selected]:bg-stone-900">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 transition-transform group-data-[selected]:translate-x-5" />
              </div>
              <span>Airplane Mode</span>
            </Switch>
          </div>
        );

      case "tabs":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Tabs</h2>
              <p className="text-stone-600">Organizes content into multiple sections.</p>
            </div>
            <Tabs>
              <TabList className="flex border-b border-stone-200">
                <Tab className="px-4 py-2 cursor-pointer outline-none border-b-2 border-transparent hover:border-stone-300 data-[selected]:border-stone-900 transition-colors">Account</Tab>
                <Tab className="px-4 py-2 cursor-pointer outline-none border-b-2 border-transparent hover:border-stone-300 data-[selected]:border-stone-900 transition-colors">Settings</Tab>
                <Tab className="px-4 py-2 cursor-pointer outline-none border-b-2 border-transparent hover:border-stone-300 data-[selected]:border-stone-900 transition-colors">Security</Tab>
              </TabList>
              <TabPanel className="p-4">
                <h3 className="font-semibold mb-2">Account Settings</h3>
                <p className="text-stone-600">Manage your account details here.</p>
              </TabPanel>
              <TabPanel className="p-4">
                <h3 className="font-semibold mb-2">General Settings</h3>
                <p className="text-stone-600">Configure your preferences.</p>
              </TabPanel>
              <TabPanel className="p-4">
                <h3 className="font-semibold mb-2">Security Settings</h3>
                <p className="text-stone-600">Update your security preferences.</p>
              </TabPanel>
            </Tabs>
          </div>
        );

      case "text-field":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Text Field</h2>
              <p className="text-stone-600">Allows a user to enter plain text.</p>
            </div>
            <div className="space-y-4 max-w-md">
              <TextField className="space-y-1">
                <Label className="text-sm font-medium">Name</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2 outline-none focus:border-stone-900" placeholder="Enter your name" />
              </TextField>
              
              <TextField type="email" isRequired className="space-y-1">
                <Label className="text-sm font-medium">Email</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2 outline-none focus:border-stone-900" placeholder="Enter your email" />
                <Text className="text-sm text-stone-500 mt-1" slot="description">We will never share your email.</Text>
              </TextField>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12 text-stone-500">
            Select a component from the sidebar
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-stone-200 bg-stone-50">
        <div className="p-4 border-b border-stone-200">
          <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Components</div>
        </div>
        <nav className="p-2">
          {components.map((component) => (
            <button
              key={component.id}
              onClick={() => setSelectedComponent(component.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors outline-none ${
                selectedComponent === component.id
                  ? "bg-stone-900 text-white"
                  : "text-stone-700 hover:bg-stone-200"
              }`}
            >
              {component.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="border-b border-stone-200 px-6 py-4">
          <h1 className="text-lg font-semibold">React Aria Components</h1>
        </header>

        <div className="flex-1 p-6">
          {renderComponent()}
        </div>
      </main>
    </div>
  );
}
