"use client";

import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  Checkbox,
  CheckboxGroup,
  ComboBox,
  DateInput,
  DatePicker,
  DateSegment,
  Dialog,
  DialogTrigger,
  Disclosure,
  DisclosurePanel,
  DropZone,
  FieldError,
  FileTrigger,
  Form,
  Group,
  Heading,
  Input,
  Label,
  Link,
  ListBox,
  ListBoxItem,
  Menu,
  MenuItem,
  MenuTrigger,
  Meter,
  Modal,
  NumberField,
  Popover,
  ProgressBar,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  SelectValue,
  Separator,
  Slider,
  SliderOutput,
  SliderThumb,
  SliderTrack,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Table,
  TableHeader,
  TableBody,
  Column,
  Row,
  Cell,
  Tabs,
  Text,
  TextField,
  TimeField,
  ToggleButton,
  Tooltip,
  TooltipTrigger,
  Breadcrumbs,
  Breadcrumb,
} from "react-aria-components";
import { useState, useCallback } from "react";

// Types
interface ListItem {
  id: string;
  name: string;
}

// Demo data
const fruits = [
  { id: "apple", name: "Apple" },
  { id: "banana", name: "Banana" },
  { id: "cherry", name: "Cherry" },
  { id: "date", name: "Date" },
  { id: "elderberry", name: "Elderberry" },
];

const tableData = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Editor" },
];

export default function ReactAriaShowcase() {
  const [selectedComponent, setSelectedComponent] = useState("button");
  
  // Form states
  const [textValue, setTextValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [numberValue, setNumberValue] = useState(0);
  const [checkboxValues, setCheckboxValues] = useState<string[]>([]);
  const [radioValue, setRadioValue] = useState("option1");
  const [switchValue, setSwitchValue] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [selectedFruit, setSelectedFruit] = useState<string | null>(null);
  const [selectedListItems, setSelectedListItems] = useState<Set<string>>(new Set());
  const [comboBoxValue, setComboBoxValue] = useState("");
  const [togglePressed, setTogglePressed] = useState(false);
  const [droppedFiles, setDroppedFiles] = useState<string[]>([]);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const components = [
    { id: "button", label: "Button" },
    { id: "toggle-button", label: "Toggle Button" },
    { id: "file-trigger", label: "File Trigger" },
    { id: "text-field", label: "Text Field" },
    { id: "search-field", label: "Search Field" },
    { id: "number-field", label: "Number Field" },
    { id: "date-picker", label: "Date Picker" },
    { id: "time-field", label: "Time Field" },
    { id: "checkbox", label: "Checkbox" },
    { id: "radio", label: "Radio Group" },
    { id: "switch", label: "Switch" },
    { id: "slider", label: "Slider" },
    { id: "meter", label: "Meter" },
    { id: "progress-bar", label: "Progress Bar" },
    { id: "form", label: "Form" },
    { id: "select", label: "Select" },
    { id: "combo-box", label: "Combo Box" },
    { id: "listbox", label: "List Box" },
    { id: "dialog", label: "Dialog" },
    { id: "popover", label: "Popover" },
    { id: "tooltip", label: "Tooltip" },
    { id: "menu", label: "Menu" },
    { id: "tabs", label: "Tabs" },
    { id: "breadcrumbs", label: "Breadcrumbs" },
    { id: "link", label: "Link" },
    { id: "disclosure", label: "Disclosure" },
    { id: "calendar", label: "Calendar" },
    { id: "table", label: "Table" },
    { id: "separator", label: "Separator" },
    { id: "drop-zone", label: "Drop Zone" },
  ];

  const onDrop = useCallback((e: { items: { kind: string; name?: string; getFile?: () => Promise<File> }[] }) => {
    const files = e.items
      .filter((item) => item.kind === "file")
      .map((item) => item.name || "unnamed")
      .filter((name): name is string => !!name);
    setDroppedFiles(files);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
  };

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
              <Button 
                onPress={() => alert("Primary clicked!")}
                className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800 pressed:bg-stone-700 outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
              >
                Primary
              </Button>
              <Button 
                onPress={() => alert("Secondary clicked!")}
                className="px-4 py-2 border border-stone-300 rounded-md hover:bg-stone-100 pressed:bg-stone-200 outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
              >
                Secondary
              </Button>
              <Button 
                isDisabled 
                className="px-4 py-2 bg-stone-200 text-stone-500 rounded-md cursor-not-allowed"
              >
                Disabled
              </Button>
            </div>
          </div>
        );

      case "toggle-button":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Toggle Button</h2>
              <p className="text-stone-600">A toggle button allows a user to toggle a selection on or off.</p>
            </div>
            <div className="flex gap-4">
              <ToggleButton
                isSelected={togglePressed}
                onChange={setTogglePressed}
                className="px-4 py-2 border border-stone-300 rounded-md hover:bg-stone-100 data-[selected]:bg-stone-900 data-[selected]:text-white data-[selected]:border-stone-900 outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
              >
                {togglePressed ? "Pressed" : "Press me"}
              </ToggleButton>
              <div className="text-sm text-stone-600">State: {togglePressed ? "ON" : "OFF"}</div>
            </div>
          </div>
        );

      case "file-trigger":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">File Trigger</h2>
              <p className="text-stone-600">Allows a user to access the file system.</p>
            </div>
            <FileTrigger
              onSelect={(files) => {
                if (!files) return;
                const fileArray = Array.from(files);
                alert(`Selected: ${fileArray.map(f => f.name).join(", ")}`);
              }}
            >
              <Button className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800 outline-none focus-visible:ring-2 focus-visible:ring-stone-400">
                Select File
              </Button>
            </FileTrigger>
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
              <TextField 
                value={textValue}
                onChange={setTextValue}
                className="space-y-1"
              >
                <Label className="text-sm font-medium">Name</Label>
                <Input className="w-full border border-stone-300 rounded-md px-3 py-2 outline-none focus:border-stone-900" placeholder="Enter your name" />
              </TextField>
              <div className="text-sm text-stone-600">Value: {textValue || "(empty)"}</div>
            </div>
          </div>
        );

      case "search-field":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Search Field</h2>
              <p className="text-stone-600">Allows a user to enter and clear a search query.</p>
            </div>
            <SearchField 
              value={searchValue}
              onChange={setSearchValue}
              className="space-y-1 max-w-md"
            >
              <Label className="text-sm font-medium">Search</Label>
              <div className="flex gap-2">
                <Input className="flex-1 border border-stone-300 rounded-md px-3 py-2 outline-none focus:border-stone-900" placeholder="Search..." />
                <Button className="px-3 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">Search</Button>
              </div>
            </SearchField>
            <div className="text-sm text-stone-600">Searching for: {searchValue || "(nothing)"}</div>
          </div>
        );

      case "number-field":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Number Field</h2>
              <p className="text-stone-600">Allows a user to enter a number with stepper buttons.</p>
            </div>
            <NumberField 
              value={numberValue}
              onChange={setNumberValue}
              className="space-y-1 max-w-xs"
            >
              <Label className="text-sm font-medium">Quantity</Label>
              <Group className="flex items-center border border-stone-300 rounded-md overflow-hidden">
                <Button 
                  slot="decrement" 
                  className="px-4 py-2 border-r border-stone-300 hover:bg-stone-100 pressed:bg-stone-200 outline-none"
                >-</Button>
                <Input className="flex-1 px-3 py-2 text-center outline-none" />
                <Button 
                  slot="increment" 
                  className="px-4 py-2 border-l border-stone-300 hover:bg-stone-100 pressed:bg-stone-200 outline-none"
                >+</Button>
              </Group>
            </NumberField>
            <div className="text-sm text-stone-600">Current value: {numberValue}</div>
          </div>
        );

      case "checkbox":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Checkbox</h2>
              <p className="text-stone-600">A checkbox allows a user to select multiple items.</p>
            </div>
            <CheckboxGroup 
              value={checkboxValues}
              onChange={setCheckboxValues}
              className="space-y-3"
            >
              <Label className="text-sm font-medium">Select options</Label>
              <Checkbox value="emails" className="group flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 border-2 border-stone-400 rounded flex items-center justify-center transition-colors group-data-[selected]:bg-stone-900 group-data-[selected]:border-stone-900">
                  <svg className="w-3.5 h-3.5 text-white opacity-0 group-data-[selected]:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Receive emails</span>
              </Checkbox>
              <Checkbox value="newsletter" className="group flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 border-2 border-stone-400 rounded flex items-center justify-center transition-colors group-data-[selected]:bg-stone-900 group-data-[selected]:border-stone-900">
                  <svg className="w-3.5 h-3.5 text-white opacity-0 group-data-[selected]:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Subscribe to newsletter</span>
              </Checkbox>
              <Checkbox value="notifications" className="group flex items-center gap-3 cursor-pointer">
                <div className="w-5 h-5 border-2 border-stone-400 rounded flex items-center justify-center transition-colors group-data-[selected]:bg-stone-900 group-data-[selected]:border-stone-900">
                  <svg className="w-3.5 h-3.5 text-white opacity-0 group-data-[selected]:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Enable notifications</span>
              </Checkbox>
            </CheckboxGroup>
            <div className="text-sm text-stone-600">Selected: {checkboxValues.join(", ") || "(none)"}</div>
          </div>
        );

      case "radio":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Radio Group</h2>
              <p className="text-stone-600">Allows a user to select a single item from mutually exclusive options.</p>
            </div>
            <RadioGroup 
              value={radioValue}
              onChange={setRadioValue}
              className="space-y-3"
            >
              <Label className="text-sm font-medium">Choose an option</Label>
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
              <Radio value="option3" className="group flex items-center gap-3 cursor-pointer outline-none">
                <div className="w-5 h-5 rounded-full border-2 border-stone-400 flex items-center justify-center transition-colors group-data-[selected]:border-stone-900">
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-900 opacity-0 group-data-[selected]:opacity-100 transition-opacity" />
                </div>
                <span>Option 3</span>
              </Radio>
            </RadioGroup>
            <div className="text-sm text-stone-600">Selected: {radioValue}</div>
          </div>
        );

      case "switch":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Switch</h2>
              <p className="text-stone-600">Allows a user to turn a setting on or off.</p>
            </div>
            <Switch 
              isSelected={switchValue}
              onChange={setSwitchValue}
              className="group flex items-center gap-3 cursor-pointer"
            >
              <div className="w-11 h-6 bg-stone-300 rounded-full relative transition-colors group-data-[selected]:bg-stone-900">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 transition-transform group-data-[selected]:translate-x-5" />
              </div>
              <span>Airplane Mode</span>
            </Switch>
            <div className="text-sm text-stone-600">State: {switchValue ? "ON" : "OFF"}</div>
          </div>
        );

      case "slider":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Slider</h2>
              <p className="text-stone-600">Allows a user to select one or more values within a range.</p>
            </div>
            <Slider 
              value={sliderValue}
              onChange={setSliderValue}
              className="max-w-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium">Volume</Label>
                <SliderOutput className="text-sm text-stone-600" />
              </div>
              <SliderTrack className="relative h-2 bg-stone-200 rounded-full">
                <SliderThumb className="w-5 h-5 bg-stone-900 rounded-full cursor-grab active:cursor-grabbing absolute top-1/2 -translate-y-1/2 -translate-x-1/2 outline-none focus-visible:ring-2 focus-visible:ring-stone-400" />
              </SliderTrack>
            </Slider>
          </div>
        );

      case "meter":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Meter</h2>
              <p className="text-stone-600">Represents a quantity within a known range.</p>
            </div>
            <Meter 
              value={75}
              minValue={0}
              maxValue={100}
              className="max-w-md space-y-2"
            >
              <div className="flex justify-between text-sm">
                <Label>Storage used</Label>
                <span className="text-stone-600">75%</span>
              </div>
              <div className="h-4 bg-stone-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-stone-900 transition-all duration-500"
                  style={{ width: "75%" }}
                />
              </div>
            </Meter>
          </div>
        );

      case "progress-bar":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Progress Bar</h2>
              <p className="text-stone-600">Shows either determinate or indeterminate progress.</p>
            </div>
            <ProgressBar 
              value={60}
              className="max-w-md space-y-2"
            >
              <div className="flex justify-between text-sm">
                <Label>Uploading... </Label>
                <span className="text-stone-600">60%</span>
              </div>
              <div className="h-4 bg-stone-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-stone-600 transition-all duration-500"
                  style={{ width: "60%" }}
                />
              </div>
            </ProgressBar>
          </div>
        );

      case "form":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Form</h2>
              <p className="text-stone-600">A form with validation and error handling.</p>
            </div>
            
            {formSubmitted ? (
              <div className="max-w-md p-4 bg-green-100 text-green-800 rounded-md">
                Form submitted successfully!
              </div>
            ) : (
              <Form onSubmit={handleFormSubmit} className="space-y-4 max-w-md">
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
                
                <Button 
                  type="submit" 
                  className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800"
                >
                  Submit
                </Button>
              </Form>
            )}
          </div>
        );

      case "select":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Select</h2>
              <p className="text-stone-600">Displays a collapsible list of options.</p>
            </div>
            <Select 
              selectedKey={selectedFruit}
              onSelectionChange={(key) => setSelectedFruit(key as string)}
              className="space-y-1 max-w-xs"
            >
              <Label className="text-sm font-medium">Favorite fruit</Label>
              <Button className="flex items-center justify-between w-full border border-stone-300 rounded-md px-3 py-2 bg-white hover:bg-stone-50 outline-none focus:border-stone-900">
                <SelectValue />
                <span aria-hidden="true">▼</span>
              </Button>
              <Popover className="bg-white border border-stone-200 rounded-md mt-1 min-w-[200px]">
                <ListBox>
                  {fruits.map((fruit) => (
                    <ListBoxItem 
                      key={fruit.id} 
                      className="px-3 py-2 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100"
                    >
                      {fruit.name}
                    </ListBoxItem>
                  ))}
                </ListBox>
              </Popover>
            </Select>
            <div className="text-sm text-stone-600">Selected: {selectedFruit || "(none)"}</div>
          </div>
        );

      case "combo-box":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Combo Box</h2>
              <p className="text-stone-600">Combines a text input with a listbox for filtering options.</p>
            </div>
            <ComboBox 
              inputValue={comboBoxValue}
              onInputChange={setComboBoxValue}
              className="space-y-1 max-w-xs"
            >
              <Label className="text-sm font-medium">Fruit</Label>
              <div className="flex gap-2">
                <Input className="flex-1 border border-stone-300 rounded-md px-3 py-2 outline-none focus:border-stone-900" />
                <Button className="px-3 py-2 bg-stone-900 text-white rounded-md">▼</Button>
              </div>
              <Popover className="bg-white border border-stone-200 rounded-md mt-1 min-w-[200px]">
                <ListBox>
                  {fruits
                    .filter(f => f.name.toLowerCase().includes(comboBoxValue.toLowerCase()))
                    .map((fruit) => (
                      <ListBoxItem 
                        key={fruit.id}
                        className="px-3 py-2 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100"
                      >
                        {fruit.name}
                      </ListBoxItem>
                    ))}
                </ListBox>
              </Popover>
            </ComboBox>
          </div>
        );

      case "listbox":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">List Box</h2>
              <p className="text-stone-600">Displays a list of options and allows selection.</p>
            </div>
            <ListBox 
              selectionMode="multiple"
              selectedKeys={selectedListItems}
              onSelectionChange={(keys) => {
                if (keys === "all") {
                  setSelectedListItems(new Set(fruits.map(f => f.id)));
                } else {
                  setSelectedListItems(new Set(Array.from(keys).map(String)));
                }
              }}
              items={fruits}
              className="border border-stone-200 rounded-md max-w-xs overflow-hidden"
            >
              {(item) => (
                <ListBoxItem className="px-4 py-3 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100 data-[selected]:bg-stone-900 data-[selected]:text-white">
                  {item.name}
                </ListBoxItem>
              )}
            </ListBox>
            <div className="text-sm text-stone-600">Selected: {Array.from(selectedListItems).join(", ") || "(none)"}</div>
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
              <Modal className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <Dialog className="bg-white rounded-lg p-6 max-w-md w-full m-4">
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

      case "popover":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Popover</h2>
              <p className="text-stone-600">An overlay element positioned relative to a trigger.</p>
            </div>
            <DialogTrigger>
              <Button className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">
                Open Popover
              </Button>
              <Popover className="bg-white border border-stone-200 rounded-lg p-4 mt-2">
                <Dialog>
                  <div className="space-y-2">
                    <h3 className="font-semibold">Popover Content</h3>
                    <p className="text-sm text-stone-600">This popover is positioned relative to its trigger.</p>
                  </div>
                </Dialog>
              </Popover>
            </DialogTrigger>
          </div>
        );

      case "tooltip":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Tooltip</h2>
              <p className="text-stone-600">Displays a description of an element on hover or focus.</p>
            </div>
            <TooltipTrigger>
              <Button className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">
                Hover me
              </Button>
              <Tooltip className="bg-stone-900 text-white px-3 py-1 rounded-md text-sm">
                This is a tooltip!
              </Tooltip>
            </TooltipTrigger>
          </div>
        );

      case "menu":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Menu</h2>
              <p className="text-stone-600">Displays a list of actions or options.</p>
            </div>
            <MenuTrigger>
              <Button className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">
                Open Menu
              </Button>
              <Popover className="bg-white border border-stone-200 rounded-md mt-1 min-w-[150px]">
                <Menu>
                  <MenuItem className="px-4 py-2 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100" onAction={() => alert("Cut")}>
                    Cut
                  </MenuItem>
                  <MenuItem className="px-4 py-2 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100" onAction={() => alert("Copy")}>
                    Copy
                  </MenuItem>
                  <MenuItem className="px-4 py-2 cursor-pointer outline-none hover:bg-stone-100 focus:bg-stone-100" onAction={() => alert("Paste")}>
                    Paste
                  </MenuItem>
                </Menu>
              </Popover>
            </MenuTrigger>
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

      case "breadcrumbs":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Breadcrumbs</h2>
              <p className="text-stone-600">Displays a hierarchy of links to the current page.</p>
            </div>
            <Breadcrumbs className="flex items-center gap-2 text-sm">
              <Breadcrumb>
                <Link className="text-stone-600 hover:text-stone-900" href="#">Home</Link>
              </Breadcrumb>
              <span className="text-stone-400">/</span>
              <Breadcrumb>
                <Link className="text-stone-600 hover:text-stone-900" href="#">Products</Link>
              </Breadcrumb>
              <span className="text-stone-400">/</span>
              <Breadcrumb>
                <span className="text-stone-900">Electronics</span>
              </Breadcrumb>
            </Breadcrumbs>
          </div>
        );

      case "link":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Link</h2>
              <p className="text-stone-600">Allows a user to navigate to another page or resource.</p>
            </div>
            <div className="space-y-2">
              <Link href="#" className="text-blue-600 hover:underline">Standard link</Link>
              <br />
              <Link href="#" className="text-stone-900 hover:text-stone-600 font-medium">Styled link</Link>
            </div>
          </div>
        );

      case "disclosure":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Disclosure</h2>
              <p className="text-stone-600">A collapsible section of content.</p>
            </div>
            <Disclosure className="border border-stone-200 rounded-md">
              <Button slot="trigger" className="w-full flex items-center justify-between px-4 py-3 hover:bg-stone-50">
                <span className="font-medium">What is React Aria?</span>
                <span className="text-stone-400">▼</span>
              </Button>
              <DisclosurePanel className="px-4 pb-4">
                <p className="text-stone-600">React Aria is a library of React Hooks that provides accessible UI primitives for your design system.</p>
              </DisclosurePanel>
            </Disclosure>
          </div>
        );

      case "calendar":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Calendar</h2>
              <p className="text-stone-600">Displays a date grid for selecting dates.</p>
            </div>
            <Calendar className="inline-block space-y-4">
              <header className="flex items-center justify-between px-4">
                <Button slot="previous" className="p-1 hover:bg-stone-100 rounded">&#8249;</Button>
                <Heading className="font-semibold" />
                <Button slot="next" className="p-1 hover:bg-stone-100 rounded">&#8250;</Button>
              </header>
              <CalendarGrid className="border-separate border-spacing-2">
                {(date) => (
                  <CalendarCell 
                    date={date} 
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-stone-100 cursor-pointer data-[selected]:bg-stone-900 data-[selected]:text-white outline-none"
                  />
                )}
              </CalendarGrid>
            </Calendar>
          </div>
        );

      case "table":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Table</h2>
              <p className="text-stone-600">Displays data in rows and columns with keyboard navigation.</p>
            </div>
            <Table aria-label="Users table" className="w-full border border-stone-200 rounded-md overflow-hidden">
              <TableHeader className="bg-stone-100">
                <Column className="px-4 py-3 text-left font-semibold">Name</Column>
                <Column className="px-4 py-3 text-left font-semibold">Email</Column>
                <Column className="px-4 py-3 text-left font-semibold">Role</Column>
              </TableHeader>
              <TableBody>
                {tableData.map((row) => (
                  <Row key={row.id} className="border-t border-stone-200 hover:bg-stone-50">
                    <Cell className="px-4 py-3">{row.name}</Cell>
                    <Cell className="px-4 py-3">{row.email}</Cell>
                    <Cell className="px-4 py-3">{row.role}</Cell>
                  </Row>
                ))}
              </TableBody>
            </Table>
          </div>
        );

      case "separator":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Separator</h2>
              <p className="text-stone-600">A visual divider between two groups of content.</p>
            </div>
            <div className="space-y-4">
              <p>Content above</p>
              <Separator className="h-px bg-stone-200" />
              <p>Content below</p>
            </div>
            
            <div className="flex gap-4 items-center mt-8">
              <p>Left</p>
              <Separator orientation="vertical" className="w-px h-6 bg-stone-200" />
              <p>Right</p>
            </div>
          </div>
        );

      case "drop-zone":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Drop Zone</h2>
              <p className="text-stone-600">An area into which objects can be dragged and dropped.</p>
            </div>
            <DropZone
              onDrop={onDrop}
              className="border-2 border-dashed border-stone-300 rounded-lg p-8 text-center hover:border-stone-400 data-[drop-target]:border-stone-900 data-[drop-target]:bg-stone-50"
            >
              <p className="text-stone-600">Drop files here</p>
              {droppedFiles.length > 0 && (
                <div className="mt-4 text-sm text-stone-900">
                  Dropped: {droppedFiles.join(", ")}
                </div>
              )}
            </DropZone>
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

      case "time-field":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-2">Time Field</h2>
              <p className="text-stone-600">Allows users to enter and edit time values using a keyboard.</p>
            </div>
            <TimeField className="space-y-1 max-w-xs">
              <Label className="text-sm font-medium">Time</Label>
              <DateInput className="flex items-center border border-stone-300 rounded-md px-3 py-2 bg-white">
                {(segment) => <DateSegment segment={segment} className="px-0.5 outline-none focus:bg-stone-200 rounded" />}
              </DateInput>
            </TimeField>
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
