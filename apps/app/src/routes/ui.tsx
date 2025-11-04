import {
  Accordion,
  Alert,
  AlertDialog,
  Autocomplete,
  Avatar,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  Chip,
  Combobox,
  DataList,
  Dialog,
  Empty,
  Field,
  Form,
  Frame,
  Group,
  Heading,
  Input,
  InputGroup,
  Kbd,
  KbdGroup,
  Label,
  Menu,
  Pagination,
  Popover,
  PreviewCard,
  Radio,
  Select,
  Sheet,
  Switch,
  Table,
  Tabs,
  Text,
  Textarea,
  Toggle,
  ToggleGroup,
  Toolbar,
  Tooltip,
  toast,
} from "@project/ui";
import { createFileRoute, Link } from "@tanstack/react-router";
import React from "react";

import AlignCenter from "~icons/iconoir/align-center";
import AlignLeft from "~icons/iconoir/align-left";
import AlignRight from "~icons/iconoir/align-right";
import ChevronsUpDown from "~icons/iconoir/arrow-separate-vertical";
import Bold from "~icons/iconoir/bold";
import Book from "~icons/iconoir/book";
import CheckCircle from "~icons/iconoir/check-circle";
import Copy from "~icons/iconoir/copy";
import DollarSign from "~icons/iconoir/dollar";
import InfoCircle from "~icons/iconoir/info-circle";
import Italic from "~icons/iconoir/italic";
import ArrowUpLeft from "~icons/iconoir/long-arrow-up-left";
import Ellipsis from "~icons/iconoir/more-horiz";
import RouteIcon from "~icons/iconoir/path-arrow";
import Pause from "~icons/iconoir/pause";
import Percentage from "~icons/iconoir/percentage";
import Play from "~icons/iconoir/play";
import Plus from "~icons/iconoir/plus";
import SkipForward from "~icons/iconoir/skip-next";
import SkipBack from "~icons/iconoir/skip-prev";
import Star from "~icons/iconoir/star";
import Trash from "~icons/iconoir/trash";
import Underline from "~icons/iconoir/underline";
import WarningCircle from "~icons/iconoir/warning-circle";
import WarningTriangle from "~icons/iconoir/warning-triangle";
import X from "~icons/iconoir/xmark";

export const Route = createFileRoute("/ui")({
  component: RouteComponent,
});

function RouteComponent() {
  const [value, setValue] = React.useState<string[]>([]);

  return (
    <div className="p-12">
      <Card.Root>
        <Card.Panel className="flex flex-col gap-12 p-12">
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Hello world</Button>
            <Button variant="outline">Hello world</Button>
            <Button variant="secondary">Hello world</Button>
            <Button variant="destructive">Hello world</Button>
            <Button variant="destructive-outline">Hello world</Button>
            <Button variant="ghost">Hello world</Button>
            <Button variant="link">Hello world</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="xs">Hello world</Button>
            <Button size="sm">Hello world</Button>
            <Button size="default">Hello world</Button>
            <Button size="lg">Hello world</Button>
            <Button size="xl">Hello world</Button>
            <Button size="icon-sm">
              <Plus />
            </Button>
            <Button size="icon">
              <Plus />
            </Button>
            <Button size="icon-lg">
              <Plus />
            </Button>
          </div>
          <div className="flex max-w-sm flex-col gap-4">
            <Input size="sm" placeholder="Enter text" aria-label="Enter text" />
            <Input size="default" placeholder="Enter text" aria-label="Enter text" />
            <Input size="lg" placeholder="Enter text" aria-label="Enter text" />
            <Input placeholder="Disabled" disabled aria-label="Disabled" />
            <Input placeholder="Invalid" aria-invalid />

            <div className="flex gap-2">
              <Input type="email" placeholder="you@example.com" aria-label="Email" />
              <Button>Send</Button>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Group.Root>
              <Group.Item render={<Button variant="outline" />}>Files</Group.Item>
              <Group.Separator />
              <Group.Item render={<Button variant="outline" />}>Media</Group.Item>
              <Group.Separator />
              <Group.Item
                render={<Button variant="outline" size="icon" aria-label="Menu" />}
              >
                <Ellipsis />
              </Group.Item>
            </Group.Root>

            <Group.Root>
              <Group.Item
                render={<Input type="text" defaultValue="https://coss.com" />}
              />
              <Group.Separator />
              <Group.Item
                render={<Button variant="outline" size="icon" aria-label="Copy" />}
              >
                <Copy />
              </Group.Item>
            </Group.Root>
          </div>
          <div className="flex max-w-sm flex-col gap-4">
            <Textarea size="sm" placeholder="Type your message here" />
            <Textarea size="default" placeholder="Type your message here" />
            <Textarea size="lg" placeholder="Type your message here" />
            <Textarea placeholder="Can't type here" disabled />
            <Textarea placeholder="Invalid" aria-invalid />
          </div>
          <div className="flex max-w-sm flex-col gap-4">
            <Select.Root items={items}>
              <Select.Trigger size="sm">
                <Select.Value />
              </Select.Trigger>
              <Select.Popup>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
            <Select.Root items={items}>
              <Select.Trigger size="default">
                <Select.Value />
              </Select.Trigger>
              <Select.Popup>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
            <Select.Root items={items}>
              <Select.Trigger size="lg">
                <Select.Value />
              </Select.Trigger>
              <Select.Popup>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
            <Select.Root items={items}>
              <Select.Trigger>
                <Select.Value />
              </Select.Trigger>
              <Select.Popup alignItemWithTrigger={false}>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
            <Select.Root multiple items={items}>
              <Select.Trigger>
                <Select.Value />
              </Select.Trigger>
              <Select.Popup>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
            <Select.Root items={items}>
              <Select.Trigger disabled>
                <Select.Value />
              </Select.Trigger>
              <Select.Popup>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
            ASTA
            <Select.Root items={items}>
              <Select.Trigger aria-invalid>
                <Select.Value />
              </Select.Trigger>
              <Select.Popup>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Root>
            <Select.Root items={[...placeholder, ...frontend, ...backend]}>
              <Select.Trigger>
                <Select.Value />
              </Select.Trigger>
              <Select.Popup>
                <Select.Group>
                  <Select.GroupLabel>Frontend</Select.GroupLabel>
                  {frontend.map(({ label, value }) => (
                    <Select.Item key={value} value={value}>
                      {label}
                    </Select.Item>
                  ))}
                </Select.Group>
                <Select.Separator />
                <Select.Group>
                  <Select.GroupLabel>Backend</Select.GroupLabel>
                  {backend.map(({ label, value }) => (
                    <Select.Item key={value} value={value}>
                      {label}
                    </Select.Item>
                  ))}
                </Select.Group>
              </Select.Popup>
            </Select.Root>
          </div>
          <div className="flex flex-col gap-4">
            <Label>
              <Checkbox.Item />
              Accept terms and conditions
            </Label>

            <Label>
              <Checkbox.Item defaultChecked disabled />
              Accept terms and conditions
            </Label>

            <div className="flex items-start gap-2">
              <Checkbox.Item id="chbx-1" defaultChecked />
              <div className="flex flex-col gap-1">
                <Label htmlFor="chbx-1">Accept terms and conditions</Label>
                <p className="text-muted-foreground text-xs">
                  By clicking this checkbox, you agree to the terms and conditions.
                </p>
              </div>
            </div>

            <Label className="flex items-start gap-2 rounded-lg border p-3 hover:border-accent-7 hover:bg-accent-a3 has-data-checked:border-accent-8 has-data-checked:bg-accent-a3 has-data-checked:text-accent-12">
              <Checkbox.Item />
              <div className="flex flex-col gap-1">
                <p className="text-sm leading-4">Enable notifications</p>
                <p className="text-xs">
                  You can enable or disable notifications at any time.
                </p>
              </div>
            </Label>

            <Checkbox.Root aria-label="Select frameworks" defaultValue={["next"]}>
              <Label>
                <Checkbox.Item value="next" />
                Next.js
              </Label>
              <Label>
                <Checkbox.Item value="vite" disabled />
                Vite
              </Label>
              <Label>
                <Checkbox.Item value="astro" aria-invalid />
                Astro
              </Label>
            </Checkbox.Root>

            <Checkbox.Root
              aria-labelledby="frameworks-caption"
              value={value}
              onValueChange={setValue}
              allValues={frontend.map((it) => it.value)}
            >
              <Label id="frameworks-caption">
                <Checkbox.Item name="frameworks" parent />
                Frameworks
              </Label>

              {frontend.map((it) => (
                <Label key={it.value} className="ms-4">
                  <Checkbox.Item value={it.value} />
                  {it.label}
                </Label>
              ))}
            </Checkbox.Root>
          </div>
          <div className="flex flex-col gap-4">
            <Radio.Root defaultValue="next">
              <Label>
                <Radio.Item value="next" /> Next.js
              </Label>
              <Label>
                <Radio.Item value="vite" disabled /> Vite (disabled)
              </Label>
              <Label>
                <Radio.Item value="astro" aria-invalid /> Astro
              </Label>
            </Radio.Root>

            <Radio.Root defaultValue="r-1">
              <div className="flex items-start gap-2">
                <Radio.Item value="r-1" id="r-1" />
                <div className="flex flex-col gap-1">
                  <Label htmlFor="r-1">Free</Label>
                  <p className="text-muted-foreground text-xs">
                    Basic features for personal use.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Radio.Item value="r-2" id="r-2" />
                <div className="flex flex-col gap-1">
                  <Label htmlFor="r-2">Pro</Label>
                  <p className="text-muted-foreground text-xs">
                    Advanced tools for professionals.
                  </p>
                </div>
              </div>
            </Radio.Root>

            <Radio.Root defaultValue="r-1">
              <Label className="flex items-start gap-2 rounded-lg border p-3 hover:border-accent-7 hover:bg-accent-a3 has-data-checked:border-accent-8 has-data-checked:bg-accent-a3 has-data-checked:text-accent-12">
                <Radio.Item value="r-1" />
                <div className="flex flex-col gap-1">
                  <p className="text-sm leading-4">Email</p>
                  <p className="text-xs">Receive notifications via email.</p>
                </div>
              </Label>
              <Label className="flex items-start gap-2 rounded-lg border p-3 hover:border-accent-7 hover:bg-accent-a3 has-data-checked:border-accent-8 has-data-checked:bg-accent-a3 has-data-checked:text-accent-12">
                <Radio.Item value="r-2" />
                <div className="flex flex-col gap-1">
                  <p className="text-sm leading-4">SMS</p>
                  <p className="text-xs">Receive notifications via text message.</p>
                </div>
              </Label>
            </Radio.Root>
          </div>
          <div className="flex flex-col gap-4">
            <Label>
              <Switch />
              Marketing emails
            </Label>

            <Label>
              <Switch disabled />
              Marketing emails
            </Label>

            <div className="flex items-start gap-2">
              <Switch id="swtch-01" defaultChecked />
              <div className="flex flex-col gap-1">
                <Label htmlFor="swtch-01">Marketing emails</Label>
                <p className="text-muted-foreground text-xs">
                  By enabling marketing emails, you agree to receive emails.
                </p>
              </div>
            </div>

            <Label
              htmlFor="swtch-02"
              className="flex items-center gap-6 rounded-lg border p-3 hover:border-accent-7 hover:bg-accent-a3 has-data-checked:border-accent-8 has-data-checked:bg-accent-a3 has-data-checked:text-accent-12"
            >
              <div className="flex flex-col gap-1">
                <p className="text-sm leading-4">Enable notifications</p>
                <p className="text-xs">
                  You can enable or disable notifications at any time.
                </p>
              </div>
              <Switch id="swtch-02" defaultChecked />
            </Label>
          </div>
          <div className="flex max-w-sm flex-col gap-4">
            <Combobox.Root items={items}>
              <Combobox.Input placeholder="Select an item..." />
              <Combobox.Popup>
                <Combobox.Empty>No results found.</Combobox.Empty>
                <Combobox.List>
                  {(item) => (
                    <Combobox.Item key={item.value} value={item}>
                      {item.label}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Root>

            <Combobox.Root items={items}>
              <Combobox.Trigger
                render={
                  <Button
                    variant="outline"
                    className="w-full justify-between font-normal"
                  />
                }
              >
                <Combobox.Value />
                <div className="flex">
                  <ChevronsUpDown className="-me-1 size-4 opacity-72" />
                </div>
              </Combobox.Trigger>
              <Combobox.Popup>
                <div className="border-b p-2">
                  <Combobox.Input
                    className="rounded-md before:rounded-[calc(var(--radius-md)-1px)]"
                    showTrigger={false}
                  />
                </div>
                <Combobox.Empty>No results found.</Combobox.Empty>
                <Combobox.List>
                  {(item) => (
                    <Combobox.Item key={item.value} value={item}>
                      {item.label}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Root>

            <Combobox.Root items={items} autoHighlight>
              <Combobox.Input placeholder="Select an item..." />
              <Combobox.Popup>
                <Combobox.Empty>No results found.</Combobox.Empty>
                <Combobox.List>
                  {(item) => (
                    <Combobox.Item key={item.value} value={item}>
                      {item.label}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Root>

            <Combobox.Root items={items} multiple>
              <Combobox.Chips>
                <Combobox.Value>
                  {(value: { value: string; label: string }[]) => (
                    <>
                      {value?.map((item) => (
                        <Combobox.Chip key={item.value} aria-label={item.value}>
                          {item.label}
                        </Combobox.Chip>
                      ))}
                      <Combobox.Input
                        placeholder={value.length > 0 ? undefined : "Select an item..."}
                        aria-label="Select an item"
                      />
                    </>
                  )}
                </Combobox.Value>
              </Combobox.Chips>
              <Combobox.Popup>
                <Combobox.Empty>No results found.</Combobox.Empty>
                <Combobox.List>
                  {(item) => <Combobox.Item value={item}>{item.label}</Combobox.Item>}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Root>
          </div>
          <div>
            <Menu.Root>
              <Menu.Trigger render={<Button variant="outline" />}>Open menu</Menu.Trigger>
              <Menu.Popup>
                <Menu.Group>
                  <Menu.GroupLabel>Playback</Menu.GroupLabel>
                  <Menu.Item>
                    <Play className="opacity-72" />
                    Play
                    <Menu.Shortcut>⌘P</Menu.Shortcut>
                  </Menu.Item>
                  <Menu.Item disabled>
                    <Pause className="opacity-72" />
                    Pause
                    <Menu.Shortcut>⇧⌘P</Menu.Shortcut>
                  </Menu.Item>
                  <Menu.Item>
                    <SkipBack className="opacity-72" />
                    Previous
                    <Menu.Shortcut>⌘[</Menu.Shortcut>
                  </Menu.Item>
                  <Menu.Item>
                    <SkipForward className="opacity-72" />
                    Next
                    <Menu.Shortcut>⌘]</Menu.Shortcut>
                  </Menu.Item>
                </Menu.Group>
                <Menu.Separator />
                <Menu.CheckboxItem>Shuffle</Menu.CheckboxItem>
                <Menu.CheckboxItem>Repeat</Menu.CheckboxItem>
                <Menu.CheckboxItem disabled>Enhanced Audio</Menu.CheckboxItem>
                <Menu.Separator />
                <Menu.Group>
                  <Menu.GroupLabel>Sort by</Menu.GroupLabel>
                  <Menu.RadioGroup>
                    <Menu.RadioItem value="artist">Artist</Menu.RadioItem>
                    <Menu.RadioItem value="album">Album</Menu.RadioItem>
                    <Menu.RadioItem value="title">Title</Menu.RadioItem>
                  </Menu.RadioGroup>
                </Menu.Group>
                <Menu.Separator />
                <Menu.Sub>
                  <Menu.SubTrigger>Add to Playlist</Menu.SubTrigger>
                  <Menu.SubPopup>
                    <Menu.Item>Jazz</Menu.Item>
                    <Menu.Sub>
                      <Menu.SubTrigger>Rock</Menu.SubTrigger>
                      <Menu.SubPopup>
                        <Menu.Item>Hard Rock</Menu.Item>
                        <Menu.Item>Soft Rock</Menu.Item>
                        <Menu.Item>Classic Rock</Menu.Item>
                        <Menu.Separator />
                        <Menu.Item>Metal</Menu.Item>
                        <Menu.Item>Punk</Menu.Item>
                        <Menu.Item>Grunge</Menu.Item>
                        <Menu.Item>Alternative</Menu.Item>
                        <Menu.Item>Indie</Menu.Item>
                        <Menu.Item>Electronic</Menu.Item>
                      </Menu.SubPopup>
                    </Menu.Sub>
                    <Menu.Item>Pop</Menu.Item>
                  </Menu.SubPopup>
                </Menu.Sub>
                <Menu.Separator />
                <Menu.Item variant="destructive">
                  <Trash />
                  Delete
                  <Menu.Shortcut>⌘⌫</Menu.Shortcut>
                </Menu.Item>
              </Menu.Popup>
            </Menu.Root>
          </div>
          <div>
            <Dialog.Root>
              <Dialog.Trigger render={<Button variant="outline" />}>
                Open Dialog
              </Dialog.Trigger>
              <Dialog.Popup className="sm:max-w-sm">
                <Form>
                  <Dialog.Header>
                    <Dialog.Title>Edit profile</Dialog.Title>
                    <Dialog.Description>
                      Make changes to your profile here. Click save when you&apos;re done.
                    </Dialog.Description>
                  </Dialog.Header>
                  <div className="flex flex-col gap-4">
                    <Field.Root>
                      <Field.Label>Name</Field.Label>
                      <Input type="text" defaultValue="Margaret Welsh" />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label>Username</Field.Label>
                      <Input type="text" defaultValue="@maggie.welsh" />
                    </Field.Root>
                  </div>
                  <Dialog.Footer>
                    <Dialog.Close render={<Button variant="ghost" />}>
                      Cancel
                    </Dialog.Close>
                    <Button type="submit">Save</Button>
                  </Dialog.Footer>
                </Form>
              </Dialog.Popup>
            </Dialog.Root>

            <Dialog.Root>
              <Dialog.Trigger render={<Button variant="outline" />}>
                Open parent
              </Dialog.Trigger>
              <Dialog.Popup showCloseButton={false}>
                <Dialog.Header>
                  <Dialog.Title>Manage team member</Dialog.Title>
                  <Dialog.Description>
                    View and manage a user in your team.
                  </Dialog.Description>
                </Dialog.Header>
                <div className="grid gap-4">
                  <div className="grid gap-1">
                    <p className="text-muted-foreground text-sm">Name</p>
                    <p className="font-medium text-sm">Bora Baloglu</p>
                  </div>
                  <div className="grid gap-1">
                    <p className="text-muted-foreground text-sm">Email</p>
                    <p className="font-medium text-sm">bora@example.com</p>
                  </div>
                </div>
                <Dialog.Footer>
                  <Dialog.Root>
                    <Dialog.Trigger render={<Button variant="outline" />}>
                      Edit details
                    </Dialog.Trigger>
                    <Dialog.Popup showCloseButton={false}>
                      <Dialog.Header>
                        <Dialog.Title>Edit details</Dialog.Title>
                        <Dialog.Description>
                          Make changes to the member&apos;s information.
                        </Dialog.Description>
                      </Dialog.Header>
                      <div className="flex flex-col gap-4">
                        <Field.Root>
                          <Field.Label>Name</Field.Label>
                          <Input type="text" defaultValue="Bora Baloglu" />
                        </Field.Root>
                        <Field.Root>
                          <Field.Label>Email</Field.Label>
                          <Input type="email" defaultValue="bora@example.com" />
                        </Field.Root>
                      </div>
                      <Dialog.Footer>
                        <Dialog.Close render={<Button variant="ghost" />}>
                          Cancel
                        </Dialog.Close>
                        <Button type="submit">Save changes</Button>
                      </Dialog.Footer>
                    </Dialog.Popup>
                  </Dialog.Root>
                </Dialog.Footer>
              </Dialog.Popup>
            </Dialog.Root>
          </div>

          <div>
            <Card.Root className="w-full max-w-xs">
              <Card.Header>
                <Card.Title>Create project</Card.Title>
                <Card.Description>Deploy your new project in one-click.</Card.Description>
              </Card.Header>
              <Form>
                <Card.Panel>
                  <div className="flex flex-col gap-4">
                    <Field.Root>
                      <Field.Label>Name</Field.Label>
                      <Input type="text" placeholder="Name of your project" />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label>Framework</Field.Label>
                      <Select.Root items={items} defaultValue="next">
                        <Select.Trigger>
                          <Select.Value />
                        </Select.Trigger>
                        <Select.Popup>
                          {items.map(({ label, value }) => (
                            <Select.Item key={value} value={value}>
                              {label}
                            </Select.Item>
                          ))}
                        </Select.Popup>
                      </Select.Root>
                    </Field.Root>
                  </div>
                </Card.Panel>
                <Card.Footer>
                  <Button className="w-full" type="submit">
                    Deploy
                  </Button>
                </Card.Footer>
              </Form>
            </Card.Root>
          </div>

          <div className="flex flex-col gap-12">
            <Frame.Root>
              <Frame.Header>
                <Frame.Title>Title</Frame.Title>
                <Frame.Description>Description</Frame.Description>
              </Frame.Header>
              <Frame.Panel>Content</Frame.Panel>
            </Frame.Root>

            <Frame.Root className="w-full">
              <Frame.Panel>
                <Table.Root>
                  <Table.Header>
                    <Table.Row>
                      <Table.Head>Project</Table.Head>
                      <Table.Head>Status</Table.Head>
                      <Table.Head>Team</Table.Head>
                      <Table.Head className="text-right">Budget</Table.Head>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    <Table.Row>
                      <Table.Cell className="font-medium">Website Redesign</Table.Cell>
                      <Table.Cell>Paid</Table.Cell>
                      <Table.Cell>Frontend Team</Table.Cell>
                      <Table.Cell className="text-right">$12,500</Table.Cell>
                    </Table.Row>
                    <Table.Row>
                      <Table.Cell className="font-medium">Mobile App</Table.Cell>
                      <Table.Cell>Unpaid</Table.Cell>
                      <Table.Cell>Mobile Team</Table.Cell>
                      <Table.Cell className="text-right">$8,750</Table.Cell>
                    </Table.Row>
                    <Table.Row>
                      <Table.Cell className="font-medium">API Integration</Table.Cell>
                      <Table.Cell>Pending</Table.Cell>
                      <Table.Cell>Backend Team</Table.Cell>
                      <Table.Cell className="text-right">$5,200</Table.Cell>
                    </Table.Row>
                    <Table.Row>
                      <Table.Cell className="font-medium">Database Migration</Table.Cell>
                      <Table.Cell>Paid</Table.Cell>
                      <Table.Cell>DevOps Team</Table.Cell>
                      <Table.Cell className="text-right">$3,800</Table.Cell>
                    </Table.Row>
                    <Table.Row>
                      <Table.Cell className="font-medium">User Dashboard</Table.Cell>
                      <Table.Cell>Paid</Table.Cell>
                      <Table.Cell>UX Team</Table.Cell>
                      <Table.Cell className="text-right">$7,200</Table.Cell>
                    </Table.Row>
                    <Table.Row>
                      <Table.Cell className="font-medium">Security Audit</Table.Cell>
                      <Table.Cell>Failed</Table.Cell>
                      <Table.Cell>Security Team</Table.Cell>
                      <Table.Cell className="text-right">$2,100</Table.Cell>
                    </Table.Row>
                  </Table.Body>
                  <Table.Footer>
                    <Table.Row>
                      <Table.Cell colSpan={3}>Total Budget</Table.Cell>
                      <Table.Cell className="text-right font-medium">$39,550</Table.Cell>
                    </Table.Row>
                  </Table.Footer>
                </Table.Root>
              </Frame.Panel>
            </Frame.Root>
          </div>

          <div>
            <Accordion.Root className="w-full" multiple={false}>
              <Accordion.Item value="item-1">
                <Accordion.Trigger>What is Base UI?</Accordion.Trigger>
                <Accordion.Panel>
                  Base UI is a library of high-quality unstyled React components for
                  design systems and web apps.
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="item-2">
                <Accordion.Trigger>How do I get started?</Accordion.Trigger>
                <Accordion.Panel>
                  Head to the "Quick start" guide in the docs. If you've used unstyled
                  libraries before, you'll feel at home.
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="item-3">
                <Accordion.Trigger>Can I use it for my project?</Accordion.Trigger>
                <Accordion.Panel>
                  Of course! Base UI is free and open source.
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion.Root>
          </div>

          <div className="flex flex-col gap-8">
            <Alert.Root>
              <Alert.Title>Heads up!</Alert.Title>
              <Alert.Description>
                <p>Describe what can be done about it here.</p>
              </Alert.Description>
            </Alert.Root>

            <Alert.Root>
              <InfoCircle />
              <Alert.Title>Heads up!</Alert.Title>
              <Alert.Description>
                Describe what can be done about it here.
              </Alert.Description>
            </Alert.Root>

            <Alert.Root>
              <InfoCircle />
              <Alert.Title>Heads up!</Alert.Title>
              <Alert.Description>
                Describe what can be done about it here.
              </Alert.Description>
              <Alert.Action>
                <Button variant="ghost" size="xs">
                  Dismiss
                </Button>
                <Button size="xs">Ok</Button>
              </Alert.Action>
            </Alert.Root>

            <Alert.Root variant="info">
              <InfoCircle />
              <Alert.Title>Heads up!</Alert.Title>
              <Alert.Description>
                Describe what can be done about it here.
              </Alert.Description>
            </Alert.Root>

            <Alert.Root variant="success">
              <CheckCircle />
              <Alert.Title>Heads up!</Alert.Title>
              <Alert.Description>
                Describe what can be done about it here.
              </Alert.Description>
            </Alert.Root>

            <Alert.Root variant="warning">
              <WarningTriangle />
              <Alert.Title>Heads up!</Alert.Title>
              <Alert.Description>
                Describe what can be done about it here.
              </Alert.Description>
            </Alert.Root>

            <Alert.Root variant="error">
              <WarningCircle />
              <Alert.Title>Heads up!</Alert.Title>
              <Alert.Description>
                Describe what can be done about it here.
              </Alert.Description>
            </Alert.Root>
          </div>

          <div>
            <AlertDialog.Root>
              <AlertDialog.Trigger render={<Button variant="destructive-outline" />}>
                Delete Account
              </AlertDialog.Trigger>
              <AlertDialog.Popup>
                <AlertDialog.Header>
                  <AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
                  <AlertDialog.Description>
                    This action cannot be undone. This will permanently delete your
                    account and remove your data from our servers.
                  </AlertDialog.Description>
                </AlertDialog.Header>
                <AlertDialog.Footer>
                  <AlertDialog.Close render={<Button variant="ghost" />}>
                    Cancel
                  </AlertDialog.Close>
                  <AlertDialog.Close render={<Button variant="destructive" />}>
                    Delete Account
                  </AlertDialog.Close>
                </AlertDialog.Footer>
              </AlertDialog.Popup>
            </AlertDialog.Root>
          </div>

          <div className="flex flex-wrap gap-2">
            <Sheet.Root>
              <Sheet.Trigger render={<Button variant="outline" />}>
                Open Right
              </Sheet.Trigger>
              <Sheet.Popup showCloseButton={false}>
                <Sheet.Header>
                  <Sheet.Title>Right</Sheet.Title>
                  <Sheet.Description>Right side of the screen.</Sheet.Description>
                </Sheet.Header>
              </Sheet.Popup>
            </Sheet.Root>
            <Sheet.Root>
              <Sheet.Trigger render={<Button variant="outline" />}>
                Open Left
              </Sheet.Trigger>
              <Sheet.Popup side="left" showCloseButton={false}>
                <Sheet.Header>
                  <Sheet.Title>Left</Sheet.Title>
                  <Sheet.Description>Left side of the screen.</Sheet.Description>
                </Sheet.Header>
              </Sheet.Popup>
            </Sheet.Root>
            <Sheet.Root>
              <Sheet.Trigger render={<Button variant="outline" />}>
                Open Top
              </Sheet.Trigger>
              <Sheet.Popup side="top" showCloseButton={false}>
                <Sheet.Header>
                  <Sheet.Title>Top</Sheet.Title>
                  <Sheet.Description>Top of the screen.</Sheet.Description>
                </Sheet.Header>
              </Sheet.Popup>
            </Sheet.Root>
            <Sheet.Root>
              <Sheet.Trigger render={<Button variant="outline" />}>
                Open Bottom
              </Sheet.Trigger>
              <Sheet.Popup side="bottom" showCloseButton={false}>
                <Sheet.Header>
                  <Sheet.Title>Bottom</Sheet.Title>
                  <Sheet.Description>Bottom of the screen.</Sheet.Description>
                </Sheet.Header>
              </Sheet.Popup>
            </Sheet.Root>
          </div>

          <div className="flex flex-col gap-8">
            <Frame.Root>
              <Frame.Panel>
                <Tabs.Root defaultValue="tab-1">
                  <Tabs.List>
                    <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
                    <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
                    <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
                  </Tabs.List>
                  <Tabs.Panel value="tab-1">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 1 content
                    </p>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-2">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 2 content
                    </p>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-3">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 3 content
                    </p>
                  </Tabs.Panel>
                </Tabs.Root>
              </Frame.Panel>
            </Frame.Root>

            <Frame.Root>
              <Frame.Panel>
                <Tabs.Root defaultValue="tab-1">
                  <div className="border-b">
                    <Tabs.List variant="underline">
                      <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
                      <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
                      <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
                    </Tabs.List>
                  </div>
                  <Tabs.Panel value="tab-1">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 1 content
                    </p>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-2">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 2 content
                    </p>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-3">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 3 content
                    </p>
                  </Tabs.Panel>
                </Tabs.Root>
              </Frame.Panel>
            </Frame.Root>

            <Frame.Root>
              <Frame.Panel>
                <Tabs.Root defaultValue="tab-1" orientation="vertical">
                  <Tabs.List>
                    <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
                    <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
                    <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
                  </Tabs.List>
                  <Tabs.Panel value="tab-1">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 1 content
                    </p>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-2">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 2 content
                    </p>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-3">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 3 content
                    </p>
                  </Tabs.Panel>
                </Tabs.Root>
              </Frame.Panel>
            </Frame.Root>

            <Frame.Root>
              <Frame.Panel>
                <Tabs.Root defaultValue="tab-1" orientation="vertical">
                  <div className="border-l">
                    <Tabs.List variant="underline">
                      <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
                      <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
                      <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
                    </Tabs.List>
                  </div>
                  <Tabs.Panel value="tab-1">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 1 content
                    </p>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-2">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 2 content
                    </p>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-3">
                    <p className="p-4 text-center text-muted-foreground text-xs">
                      Tab 3 content
                    </p>
                  </Tabs.Panel>
                </Tabs.Root>
              </Frame.Panel>
            </Frame.Root>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={() => {
                toast.add({
                  title: "Success!",
                  description: "Your changes have been saved.",
                  type: "success",
                });
              }}
            >
              Success Toast
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                toast.add({
                  title: "Uh oh! Something went wrong.",
                  description: "There was a problem with your request.",
                  type: "error",
                });
              }}
            >
              Error Toast
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                toast.add({
                  title: "Heads up!",
                  description: "You can add components to your app using the cli.",
                  type: "info",
                });
              }}
            >
              Info Toast
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                toast.add({
                  title: "Warning!",
                  description: "Your session is about to expire.",
                  type: "warning",
                });
              }}
            >
              Warning Toast
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                toast.add({
                  title: "Loading…",
                  description: "Please wait while we process your request.",
                  type: "loading",
                });
              }}
            >
              Loading Toast
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                const id = toast.add({
                  title: "Action performed",
                  description: "You can undo this action.",
                  type: "success",
                  actionProps: {
                    children: "Undo",
                    onClick: () => {
                      toast.close(id);
                      toast.add({
                        title: "Action undone",
                        description: "The action has been reverted.",
                        type: "info",
                      });
                    },
                  },
                  timeout: 1000000,
                });
              }}
            >
              Perform Action
            </Button>

            <Button
              variant="outline"
              onClick={() => {
                toast.promise(
                  new Promise<string>((resolve, reject) => {
                    const shouldSucceed = Math.random() > 0.3;
                    setTimeout(() => {
                      if (shouldSucceed) {
                        resolve("Data loaded successfully");
                      } else {
                        reject(new Error("Failed to load data"));
                      }
                    }, 2000);
                  }),
                  {
                    loading: {
                      title: "Loading…",
                      description: "The promise is loading.",
                    },
                    success: (data: string) => ({
                      title: "This is a success toast!",
                      description: `Success: ${data}`,
                    }),
                    error: () => ({
                      title: "Something went wrong",
                      description: "Please try again.",
                    }),
                  },
                );
              }}
            >
              Run Promise
            </Button>
          </div>

          <div>
            <Popover.Root>
              <Popover.Trigger render={<Button variant="outline" />}>
                Open Popover
              </Popover.Trigger>
              <Popover.Popup className="w-80">
                <div className="mb-4">
                  <Popover.Title className="text-base">Send us feedback</Popover.Title>
                  <Popover.Description>
                    Let us know how we can improve.
                  </Popover.Description>
                </div>
                <Form>
                  <Field.Root>
                    <Textarea
                      id="feedback"
                      placeholder="How can we improve?"
                      aria-label="Send feedback"
                    />
                  </Field.Root>
                  <Button type="submit">Send feedback</Button>
                </Form>
              </Popover.Popup>
            </Popover.Root>

            <Popover.Root>
              <Popover.Trigger render={<Button variant="outline" />}>
                Open Popover
              </Popover.Trigger>
              <Popover.Popup className="w-80">
                <Popover.Close className="pointer-coarse:after:-inset-1 absolute end-2 top-2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-72 outline-none transition-[color,background-color,box-shadow,opacity] pointer-coarse:after:absolute hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0">
                  <X />
                  <span className="sr-only">Close</span>
                </Popover.Close>
                <div className="mb-2">
                  <Popover.Title className="text-base">Notifications</Popover.Title>
                  <Popover.Description>
                    You are all caught up. Good job!
                  </Popover.Description>
                </div>
                <Popover.Close render={<Button variant="outline" />}>Close</Popover.Close>
              </Popover.Popup>
            </Popover.Root>
          </div>

          <div>
            <Tooltip.Provider>
              <Tooltip.Root>
                <Tooltip.Trigger render={<Button variant="outline" />}>
                  Tooltip 1
                </Tooltip.Trigger>
                <Tooltip.Popup>Content 1</Tooltip.Popup>
              </Tooltip.Root>

              <Tooltip.Root>
                <Tooltip.Trigger render={<Button variant="outline" />}>
                  Tooltip 2
                </Tooltip.Trigger>
                <Tooltip.Popup>Content 2</Tooltip.Popup>
              </Tooltip.Root>
            </Tooltip.Provider>
          </div>

          <div className="flex flex-col">
            <Text size="xs">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="sm">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="md">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="lg">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="xl">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="2xl">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="3xl">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="4xl">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="5xl">The quick brown fox jumps over the lazy dog.</Text>
            <Text size="6xl">The quick brown fox jumps over the lazy dog.</Text>
          </div>

          <div className="flex flex-col">
            <Heading size="xs">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="sm">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="md">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="lg">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="xl">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="2xl">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="3xl">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="4xl">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="5xl">The quick brown fox jumps over the lazy dog.</Heading>
            <Heading size="6xl">The quick brown fox jumps over the lazy dog.</Heading>
          </div>

          <div>
            <Frame.Root>
              <Frame.Panel className="flex flex-col">
                <DataList.Root>
                  <DataList.Item>
                    <DataList.Label>Status</DataList.Label>
                    <DataList.Value>Authorized</DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label>ID</DataList.Label>
                    <DataList.Value>u_2J89JSA4GJ</DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label>Name</DataList.Label>
                    <DataList.Value>Vlad Moroz</DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label>Email</DataList.Label>
                    <DataList.Value>vlad@workos.com</DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label>Company</DataList.Label>
                    <DataList.Value className="font-mono">WorkOS</DataList.Value>
                  </DataList.Item>
                </DataList.Root>
              </Frame.Panel>
            </Frame.Root>
          </div>

          <div>
            <Autocomplete.Root items={backend}>
              <Autocomplete.Input placeholder="Search..." />
              <Autocomplete.Popup>
                <Autocomplete.Empty>No results found.</Autocomplete.Empty>
                <Autocomplete.List>
                  {(item) => (
                    <Autocomplete.Item key={item.value} value={item}>
                      {item.label}
                    </Autocomplete.Item>
                  )}
                </Autocomplete.List>
              </Autocomplete.Popup>
            </Autocomplete.Root>
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip>Chip</Chip>
            <Chip variant="info">Chip</Chip>
            <Chip variant="success">Chip</Chip>
            <Chip variant="warning">Chip</Chip>
            <Chip variant="danger">Chip</Chip>
            <Chip variant="outline">Chip</Chip>
            <Chip rounded>Chip</Chip>
            <Chip rounded variant="info">
              Chip
            </Chip>
            <Chip rounded variant="success">
              Chip
            </Chip>
            <Chip rounded variant="warning">
              Chip
            </Chip>
            <Chip rounded variant="danger">
              Chip
            </Chip>
            <Chip rounded variant="outline">
              Chip
            </Chip>
          </div>
          <div>
            <Avatar.Root>
              <Avatar.Fallback>LT</Avatar.Fallback>
            </Avatar.Root>

            <div className="flex items-center gap-4">
              <Avatar.Root>
                <Avatar.Image
                  src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=96&h=96&dpr=2&q=80"
                  alt="User"
                />
                <Avatar.Fallback>AV</Avatar.Fallback>
              </Avatar.Root>
              <Avatar.Root className="size-12">
                <Avatar.Image
                  src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=144&h=144&dpr=2&q=80"
                  alt="User"
                />
                <Avatar.Fallback>AV</Avatar.Fallback>
              </Avatar.Root>
              <Avatar.Root className="size-16">
                <Avatar.Image
                  src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=192&h=192&dpr=2&q=80"
                  alt="User"
                />
                <Avatar.Fallback>AV</Avatar.Fallback>
              </Avatar.Root>
            </div>

            <div className="-space-x-[0.6rem] flex">
              <Avatar.Root className="ring-2 ring-background">
                <Avatar.Image
                  src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=96&h=96&dpr=2&q=80"
                  alt="U1"
                />
                <Avatar.Fallback>U1</Avatar.Fallback>
              </Avatar.Root>
              <Avatar.Root className="ring-2 ring-background">
                <Avatar.Image
                  src="https://images.unsplash.com/photo-1628157588553-5eeea00af15c?w=96&h=96&dpr=2&q=80"
                  alt="U2"
                />
                <Avatar.Fallback>U2</Avatar.Fallback>
              </Avatar.Root>
              <Avatar.Root className="ring-2 ring-background">
                <Avatar.Image
                  src="https://images.unsplash.com/photo-1655874819398-c6dfbec68ac7?w=96&h=96&dpr=2&q=80"
                  alt="U3"
                />
                <Avatar.Fallback>U3</Avatar.Fallback>
              </Avatar.Root>
            </div>
          </div>

          <div>
            <Breadcrumb.Root>
              <Breadcrumb.List>
                <Breadcrumb.Item>
                  <Breadcrumb.Link render={<Link to="/" />}>Home</Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item>
                  <Menu.Root>
                    <Menu.Trigger
                      render={
                        <Button size="icon-sm" variant="ghost" className="-m-1.5" />
                      }
                    >
                      <Breadcrumb.Ellipsis />
                    </Menu.Trigger>
                    <Menu.Popup align="start">
                      <Menu.Item render={<Link to="/docs" />}>Docs</Menu.Item>
                      <Menu.Item render={<Link to="/particles" />}>Particles</Menu.Item>
                    </Menu.Popup>
                  </Menu.Root>
                </Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item>
                  <Breadcrumb.Link render={<Link to="/docs/components" />}>
                    Components
                  </Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Item>
                  <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
                </Breadcrumb.Item>
              </Breadcrumb.List>
            </Breadcrumb.Root>

            <Breadcrumb.Root>
              <Breadcrumb.List>
                <Breadcrumb.Item>
                  <Breadcrumb.Link render={<Link href="/" />}>Home</Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Separator> / </Breadcrumb.Separator>
                <Breadcrumb.Item>
                  <Breadcrumb.Link render={<Link href="/docs/components" />}>
                    Components
                  </Breadcrumb.Link>
                </Breadcrumb.Item>
                <Breadcrumb.Separator> / </Breadcrumb.Separator>
                <Breadcrumb.Item>
                  <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
                </Breadcrumb.Item>
              </Breadcrumb.List>
            </Breadcrumb.Root>
          </div>

          <div>
            <Pagination.Root>
              <Pagination.Content>
                <Pagination.Item>
                  <Pagination.Previous href="#" />
                </Pagination.Item>
                <Pagination.Item>
                  <Pagination.Link href="#">1</Pagination.Link>
                </Pagination.Item>

                <Pagination.Item>
                  <Pagination.Link state="active" href="#">
                    2
                  </Pagination.Link>
                </Pagination.Item>
                <Pagination.Item>
                  <Pagination.Link href="#">3</Pagination.Link>
                </Pagination.Item>

                <Pagination.Item>
                  <Pagination.Ellipsis />
                </Pagination.Item>
                <Pagination.Item>
                  <Pagination.Next href="#" />
                </Pagination.Item>
              </Pagination.Content>
            </Pagination.Root>
          </div>

          <div>
            <PreviewCard.Root>
              <PreviewCard.Trigger render={<Button variant="ghost" />}>
                @project/ui
              </PreviewCard.Trigger>
              <PreviewCard.Popup>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <h4 className="font-medium text-sm">@project/ui</h4>
                    <p className="text-muted-foreground text-sm">
                      Beautifully designed components that you can copy and paste into
                      your apps.
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground text-xs">
                    <div className="flex items-center gap-1">
                      <span
                        className="size-2 rounded-full bg-info-8"
                        aria-hidden="true"
                      ></span>
                      <span>TypeScript</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="size-3" />
                      <span>58.2k</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ArrowUpLeft className="size-3" />
                      <span>5.1k</span>
                    </div>
                  </div>
                </div>
              </PreviewCard.Popup>
            </PreviewCard.Root>
          </div>

          <div className="flex flex-wrap gap-2">
            <Toggle>Toggle</Toggle>
            <Toggle variant="outline">Outline Toggle</Toggle>
            <Toggle variant="outline" aria-label="Toggle bold">
              <Star />
            </Toggle>

            <Toggle variant="outline" size="sm">
              Small
            </Toggle>

            <Toggle variant="outline" size="lg">
              Large
            </Toggle>

            <Toggle variant="outline" disabled>
              Disabled
            </Toggle>

            <div className="flex items-center gap-1">
              <Toggle variant="outline" aria-label="Toggle bold">
                <Bold />
              </Toggle>
              <Toggle variant="outline" aria-label="Toggle italic">
                <Italic />
              </Toggle>
              <Toggle variant="outline" aria-label="Toggle underline">
                <Underline />
              </Toggle>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <ToggleGroup.Root size="sm" defaultValue={["bold"]}>
              <ToggleGroup.Item value="bold" aria-label="Toggle bold">
                <Bold />
              </ToggleGroup.Item>
              <ToggleGroup.Item value="italic" aria-label="Toggle italic">
                <Italic />
              </ToggleGroup.Item>
              <ToggleGroup.Item value="underline" aria-label="Toggle underline">
                <Underline />
              </ToggleGroup.Item>
            </ToggleGroup.Root>

            <ToggleGroup.Root size="sm" defaultValue={["bold"]}>
              <ToggleGroup.Item value="bold" aria-label="Toggle bold">
                <Bold />
              </ToggleGroup.Item>
              <ToggleGroup.Item value="italic" disabled aria-label="Toggle italic">
                <Italic />
              </ToggleGroup.Item>
              <ToggleGroup.Item value="underline" aria-label="Toggle underline">
                <Underline />
              </ToggleGroup.Item>
            </ToggleGroup.Root>

            <ToggleGroup.Root size="lg" defaultValue={["bold"]}>
              <ToggleGroup.Item value="bold" aria-label="Toggle bold">
                <Bold />
              </ToggleGroup.Item>
              <ToggleGroup.Item value="italic" aria-label="Toggle italic">
                <Italic />
              </ToggleGroup.Item>
              <ToggleGroup.Item value="underline" aria-label="Toggle underline">
                <Underline />
              </ToggleGroup.Item>
            </ToggleGroup.Root>

            <ToggleGroup.Root variant="outline" defaultValue={["bold"]}>
              <ToggleGroup.Item value="bold" aria-label="Toggle bold">
                <Bold />
              </ToggleGroup.Item>
              <ToggleGroup.Item value="italic" aria-label="Toggle italic">
                <Italic />
              </ToggleGroup.Item>
              <ToggleGroup.Item value="underline" aria-label="Toggle underline">
                <Underline />
              </ToggleGroup.Item>
            </ToggleGroup.Root>

            <ToggleGroup.Root variant="outline" defaultValue={["bold"]}>
              <ToggleGroup.Item value="bold" aria-label="Toggle bold">
                <Bold />
              </ToggleGroup.Item>
              <ToggleGroup.Separator />
              <ToggleGroup.Item value="italic" aria-label="Toggle italic">
                <Italic />
              </ToggleGroup.Item>
              <ToggleGroup.Separator />
              <ToggleGroup.Item value="underline" aria-label="Toggle underline">
                <Underline />
              </ToggleGroup.Item>
            </ToggleGroup.Root>

            <ToggleGroup.Root variant="outline" defaultValue={["bold"]} multiple>
              <ToggleGroup.Item value="bold" aria-label="Toggle bold">
                <Bold />
              </ToggleGroup.Item>
              <ToggleGroup.Separator />
              <ToggleGroup.Item value="italic" aria-label="Toggle italic">
                <Italic />
              </ToggleGroup.Item>
              <ToggleGroup.Separator />
              <ToggleGroup.Item value="underline" aria-label="Toggle underline">
                <Underline />
              </ToggleGroup.Item>
            </ToggleGroup.Root>

            <Tooltip.Provider>
              <ToggleGroup.Root defaultValue={["bold"]} multiple>
                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={<Toggle value="bold" aria-label="Toggle bold" />}
                  >
                    <Bold />
                  </Tooltip.Trigger>
                  <Tooltip.Popup>Bold</Tooltip.Popup>
                </Tooltip.Root>
                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={<Toggle value="italic" aria-label="Toggle italic" />}
                  >
                    <Italic />
                  </Tooltip.Trigger>
                  <Tooltip.Popup>Italic</Tooltip.Popup>
                </Tooltip.Root>
                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={<Toggle value="underline" aria-label="Toggle underline" />}
                  >
                    <Underline />
                  </Tooltip.Trigger>
                  <Tooltip.Popup>Underline</Tooltip.Popup>
                </Tooltip.Root>
              </ToggleGroup.Root>
            </Tooltip.Provider>
          </div>

          <div className="flex flex-col gap-4">
            <Tooltip.Provider>
              <Toolbar.Root>
                <ToggleGroup.Root className="border-none p-0" defaultValue={["left"]}>
                  <Tooltip.Root>
                    <Tooltip.Trigger
                      render={
                        <Toolbar.Button
                          render={<ToggleGroup.Item value="left" />}
                          aria-label="Align left"
                        >
                          <AlignLeft />
                        </Toolbar.Button>
                      }
                    />
                    <Tooltip.Popup sideOffset={8}>Align left</Tooltip.Popup>
                  </Tooltip.Root>
                  <Tooltip.Root>
                    <Tooltip.Trigger
                      render={
                        <Toolbar.Button
                          render={
                            <ToggleGroup.Item value="center" aria-label="Toggle center" />
                          }
                          aria-label="Align center"
                        >
                          <AlignCenter />
                        </Toolbar.Button>
                      }
                    />
                    <Tooltip.Popup sideOffset={8}>Align center</Tooltip.Popup>
                  </Tooltip.Root>
                  <Tooltip.Root>
                    <Tooltip.Trigger
                      render={
                        <Toolbar.Button
                          render={
                            <ToggleGroup.Item value="right" aria-label="Toggle right" />
                          }
                          aria-label="Align right"
                        >
                          <AlignRight />
                        </Toolbar.Button>
                      }
                    />
                    <Tooltip.Popup sideOffset={8}>Align right</Tooltip.Popup>
                  </Tooltip.Root>
                </ToggleGroup.Root>

                <Toolbar.Separator />

                <Toolbar.Group>
                  <Tooltip.Root>
                    <Tooltip.Trigger
                      render={
                        <Toolbar.Button
                          render={<Button variant="ghost" size="icon" />}
                          aria-label="Format as currency"
                        >
                          <DollarSign />
                        </Toolbar.Button>
                      }
                    />
                    <Tooltip.Popup sideOffset={8}>Format as currency</Tooltip.Popup>
                  </Tooltip.Root>
                  <Tooltip.Root>
                    <Tooltip.Trigger
                      render={
                        <Toolbar.Button
                          render={<Button variant="ghost" size="icon" />}
                          aria-label="Format as percent"
                        >
                          <Percentage />
                        </Toolbar.Button>
                      }
                    />
                    <Tooltip.Popup sideOffset={8}>Format as percent</Tooltip.Popup>
                  </Tooltip.Root>
                </Toolbar.Group>

                <Toolbar.Separator />

                <Toolbar.Group>
                  <Select.Root items={fonts} defaultValue="helvetica">
                    <Tooltip.Root>
                      <Tooltip.Trigger
                        render={
                          <Toolbar.Button
                            nativeButton={false}
                            render={
                              <Select.Trigger>
                                <Select.Value />
                              </Select.Trigger>
                            }
                          />
                        }
                      />
                      <Tooltip.Popup sideOffset={8}>
                        Select a different font
                      </Tooltip.Popup>
                    </Tooltip.Root>
                    <Select.Popup>
                      {fonts.map(({ label, value }) => (
                        <Select.Item key={value} value={value}>
                          {label}
                        </Select.Item>
                      ))}
                    </Select.Popup>
                  </Select.Root>
                </Toolbar.Group>

                <Toolbar.Separator />

                <Toolbar.Group>
                  <Toolbar.Button render={<Button />}>Save</Toolbar.Button>
                </Toolbar.Group>
              </Toolbar.Root>
            </Tooltip.Provider>
          </div>

          <div>
            <Form className="max-w-md">
              <Field.Group>
                <Field.FieldSet>
                  <Field.Legend>Payment Method</Field.Legend>
                  {/*<Field.Description>
                    All transactions are secure and encrypted
                  </Field.Description>*/}
                  <Field.Group>
                    <Field.Root>
                      <Field.Label htmlFor="checkout-7j9-card-name-43j">
                        Name on Card
                      </Field.Label>
                      <Input
                        id="checkout-7j9-card-name-43j"
                        placeholder="Evil Rabbit"
                        required
                      />
                    </Field.Root>
                    <Field.Root>
                      <Field.Label htmlFor="checkout-7j9-card-number-uw1">
                        Card Number
                      </Field.Label>
                      <Input
                        id="checkout-7j9-card-number-uw1"
                        placeholder="1234 5678 9012 3456"
                        required
                      />
                      <Field.Description>
                        Enter your 16-digit card number
                      </Field.Description>
                    </Field.Root>
                    <div className="grid grid-cols-3 gap-4">
                      <Field.Root>
                        <Field.Label htmlFor="checkout-exp-month-ts6">Month</Field.Label>
                        <Select.Root items={items}>
                          <Select.Trigger>
                            <Select.Value />
                          </Select.Trigger>
                          <Select.Popup>
                            {items.map((item) => (
                              <Select.Item key={item.value} value={item.value}>
                                {item.label}
                              </Select.Item>
                            ))}
                          </Select.Popup>
                        </Select.Root>
                      </Field.Root>
                      <Field.Root>
                        <Field.Label htmlFor="checkout-7j9-exp-year-f59">
                          Year
                        </Field.Label>
                        <Select.Root items={items}>
                          <Select.Trigger>
                            <Select.Value />
                          </Select.Trigger>
                          <Select.Popup>
                            {items.map((item) => (
                              <Select.Item key={item.value} value={item.value}>
                                {item.label}
                              </Select.Item>
                            ))}
                          </Select.Popup>
                        </Select.Root>
                      </Field.Root>
                      <Field.Root>
                        <Field.Label htmlFor="checkout-7j9-cvv">CVV</Field.Label>
                        <Input id="checkout-7j9-cvv" placeholder="123" required />
                      </Field.Root>
                    </div>
                  </Field.Group>
                </Field.FieldSet>
                <Field.Separator />
                <Field.FieldSet>
                  <Field.Legend>Billing Address</Field.Legend>
                  {/*<Field.Description>
                    The billing address associated with your payment method
                  </Field.Description>*/}
                  <Field.Group>
                    <Field.Root orientation="horizontal">
                      <Checkbox.Item
                        id="checkout-7j9-same-as-shipping-wgm"
                        defaultChecked
                      />
                      <Field.Label
                        htmlFor="checkout-7j9-same-as-shipping-wgm"
                        className="font-normal"
                      >
                        Same as shipping address
                      </Field.Label>
                    </Field.Root>
                  </Field.Group>
                </Field.FieldSet>
                <Field.FieldSet>
                  <Field.Group>
                    <Field.Root>
                      <Field.Label htmlFor="checkout-7j9-optional-comments">
                        Comments
                      </Field.Label>
                      <Textarea
                        id="checkout-7j9-optional-comments"
                        placeholder="Add any additional comments"
                        className="resize-none"
                      />
                    </Field.Root>
                  </Field.Group>
                </Field.FieldSet>
                <Field.Root orientation="horizontal">
                  <Button type="submit">Submit</Button>
                  <Button variant="outline" type="button">
                    Cancel
                  </Button>
                </Field.Root>
              </Field.Group>
            </Form>
          </div>

          <div className="w-full max-w-4xl">
            <form>
              <Field.FieldSet>
                <Field.Legend>Profile</Field.Legend>
                {/*<Field.Description>Fill in your profile information.</Field.Description>*/}
                <Field.Separator />
                <Field.Group>
                  <Field.Root orientation="responsive">
                    <Field.Content>
                      <Field.Label htmlFor="name">Name</Field.Label>
                      <Field.Description>
                        Provide your full name for identification
                      </Field.Description>
                    </Field.Content>
                    <Input id="name" placeholder="Evil Rabbit" required />
                  </Field.Root>
                  <Field.Separator />
                  <Field.Root orientation="responsive">
                    <Field.Content>
                      <Field.Label htmlFor="lastName">Message</Field.Label>
                      <Field.Description>
                        You can write your message here. Keep it short, preferably under
                        100 characters.
                      </Field.Description>
                    </Field.Content>
                    <Textarea
                      id="message"
                      placeholder="Hello, world!"
                      required
                      className="min-h-[100px] resize-none sm:min-w-[300px]"
                    />
                  </Field.Root>
                  <Field.Separator />
                  <Field.Root orientation="responsive">
                    <Button type="submit">Submit</Button>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </Field.Root>
                </Field.Group>
              </Field.FieldSet>
            </form>
          </div>

          <Card.Root>
            <Card.Panel>
              <Empty.Root>
                <Empty.Header>
                  <Empty.Media variant="icon">
                    <RouteIcon />
                  </Empty.Media>
                  <Empty.Title>No upcoming meetings</Empty.Title>
                  <Empty.Description>Create a meeting to get started.</Empty.Description>
                </Empty.Header>
                <Empty.Content>
                  <div className="flex gap-2">
                    <Button size="sm">Create meeting</Button>
                    <Button variant="outline" size="sm">
                      <Book className="opacity-72" />
                      View docs
                    </Button>
                  </div>
                </Empty.Content>
              </Empty.Root>
            </Card.Panel>
          </Card.Root>

          <div className="flex flex-col gap-4">
            <div>
              <p className="mb-2 text-muted-foreground text-sm">Single keys:</p>
              <div className="flex gap-2">
                <Kbd>K</Kbd>
                <Kbd>⌘</Kbd>
                <Kbd>⌃</Kbd>
                <Kbd>⇧</Kbd>
              </div>
            </div>

            <div>
              <p className="mb-2 text-muted-foreground text-sm">Key combinations:</p>
              <div className="flex gap-2">
                <KbdGroup>
                  <Kbd>⌘</Kbd>
                  <Kbd>K</Kbd>
                </KbdGroup>
                <KbdGroup>
                  <Kbd>⌘</Kbd>
                  <Kbd>Shift</Kbd>
                  <Kbd>P</Kbd>
                </KbdGroup>
                <KbdGroup>
                  <Kbd>Ctrl</Kbd>
                  <Kbd>Alt</Kbd>
                  <Kbd>Delete</Kbd>
                </KbdGroup>
              </div>
            </div>
          </div>

          <div className="flex max-w-md flex-col gap-4">
            <InputGroup.Root>
              <InputGroup.Input
                type="search"
                placeholder="rizesql"
                aria-label="Set your URL"
              />
              <InputGroup.Addon>
                <InputGroup.Text>app.com/</InputGroup.Text>
              </InputGroup.Addon>
            </InputGroup.Root>

            <InputGroup.Root>
              <InputGroup.Input
                type="text"
                placeholder="coss"
                aria-label="Enter your domain"
              />
              <InputGroup.Addon>
                <InputGroup.Text>https://</InputGroup.Text>
              </InputGroup.Addon>
              <InputGroup.Addon align="inline-end">
                <InputGroup.Text>.com</InputGroup.Text>
              </InputGroup.Addon>
            </InputGroup.Root>

            <InputGroup.Root>
              <InputGroup.Input type="search" placeholder="Type to search…" />
              <InputGroup.Addon align="inline-end">
                <Chip variant="info">Chip</Chip>
              </InputGroup.Addon>
            </InputGroup.Root>

            <InputGroup.Root>
              <InputGroup.Input type="search" placeholder="Search…" />
              <InputGroup.Addon align="inline-end">
                <Kbd>⌘K</Kbd>
              </InputGroup.Addon>
            </InputGroup.Root>

            <InputGroup.Root>
              <InputGroup.Textarea placeholder="Ask, Search or Chat…" />

              <InputGroup.Addon align="block-end">
                <Menu.Root>
                  <Tooltip.Root>
                    <Tooltip.Trigger
                      render={
                        <Menu.Trigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              className="rounded-full"
                              aria-label="Add files"
                            />
                          }
                        >
                          <Plus />
                        </Menu.Trigger>
                      }
                    />
                    <Tooltip.Popup>Add files and more</Tooltip.Popup>
                  </Tooltip.Root>
                  <Menu.Popup align="start">
                    <Menu.Item>Add photos &amp; files</Menu.Item>
                    <Menu.Item>Create image</Menu.Item>
                    <Menu.Item>Thinking</Menu.Item>
                    <Menu.Item>Deep research</Menu.Item>
                  </Menu.Popup>
                </Menu.Root>

                <Tooltip.Root>
                  <Tooltip.Trigger
                    render={
                      <Button
                        variant="default"
                        className="ml-auto rounded-full"
                        size="icon-sm"
                        aria-label="Send"
                      >
                        <ArrowUpLeft />
                      </Button>
                    }
                  />
                  <Tooltip.Popup>Send</Tooltip.Popup>
                </Tooltip.Root>
              </InputGroup.Addon>
            </InputGroup.Root>
          </div>
        </Card.Panel>
      </Card.Root>
    </div>
  );
}

const items = [
  { label: "Select framework", value: null },
  { label: "Next.js", value: "next" },
  { label: "Vite", value: "vite" },
  { label: "Astro", value: "astro" },
];

const placeholder = [{ label: "Select framework", value: null }];

const frontend = [
  { label: "Next.js", value: "next" },
  { label: "Vite", value: "vite" },
  { label: "Astro", value: "astro" },
];

const backend = [
  { label: "Express", value: "express" },
  { label: "NestJS", value: "nestjs" },
  { label: "Fastify", value: "fastify" },
  { label: "Django", value: "django" },
  { label: "Flask", value: "flask" },
  { label: "Rails", value: "rails" },
];

const fonts = [
  { label: "Helvetica", value: "helvetica" },
  { label: "Arial", value: "arial" },
  { label: "Times New Roman", value: "times-new-roman" },
];
