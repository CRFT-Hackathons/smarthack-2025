import { Menu } from "@base-ui-components/react";
import type React from "react";

import Check from "~icons/iconoir/check";
import ChevronRight from "~icons/iconoir/nav-arrow-right";

import { cn } from "../cn";

export namespace MenuRoot {
  export interface Props extends Menu.Root.Props {}
}
export const MenuRoot = Menu.Root;

export namespace MenuPortal {
  export interface Props extends Menu.Portal.Props {}
}
export const MenuPortal = Menu.Portal;

export namespace MenuTrigger {
  export interface Props extends Menu.Trigger.Props {}
}
export function MenuTrigger(props: MenuTrigger.Props) {
  return <Menu.Trigger data-slot="menu-trigger" {...props} />;
}

export namespace MenuPopup {
  export interface Variant {
    align: Menu.Positioner.Props["align"];
    sideOffset: Menu.Positioner.Props["sideOffset"];
    alignOffset: Menu.Positioner.Props["alignOffset"];
  }
  export interface Props extends Menu.Popup.Props, Partial<Variant> {}
}
export function MenuPopup({
  className,
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  ...props
}: MenuPopup.Props) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        data-slot="menu-positioner"
        className="z-50"
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
      >
        <span className="relative flex origin-(--transform-origin) rounded-lg border bg-popover bg-clip-padding shadow-lg transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] has-data-starting-style:scale-98 has-data-starting-style:opacity-0 dark:bg-clip-border dark:before:shadow-[0_-1px_--theme(--color-white/8%)]">
          <Menu.Popup
            data-slot="menu-popup"
            className={cn(
              "max-h-(--available-height) min-w-32 overflow-y-auto p-1",
              className,
            )}
            {...props}
          />
        </span>
      </Menu.Positioner>
    </Menu.Portal>
  );
}

export namespace MenuGroup {
  export interface Props extends Menu.Group.Props {}
}
export function MenuGroup(props: MenuGroup.Props) {
  return <Menu.Group data-slot="menu-group" {...props} />;
}

export namespace MenuItem {
  export interface Variant {
    inset: boolean;
    variant: "default" | "destructive";
  }
  export interface Props extends Menu.Item.Props, Partial<Variant> {}
}
export function MenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuItem.Props) {
  return (
    <Menu.Item
      data-slot="menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base outline-none data-highlighted:data-[variant=destructive]:bg-danger-a3 data-disabled:pointer-events-none data-highlighted:bg-accent-a3 data-inset:ps-8 data-[variant=destructive]:text-destructive-foreground data-highlighted:text-accent-12 data-disabled:opacity-64 sm:text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

export namespace MenuCheckboxItem {
  export interface Props extends Menu.CheckboxItem.Props {}
}
export function MenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: MenuCheckboxItem.Props) {
  return (
    <Menu.CheckboxItem
      data-slot="menu-checkbox-item"
      className={cn(
        "grid in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default grid-cols-[1rem_1fr] items-center gap-2 rounded-sm py-1 ps-2 pe-4 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent-a3 data-highlighted:text-accent-12 data-disabled:opacity-64 sm:text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      checked={checked}
      {...props}
    >
      <Menu.CheckboxItemIndicator className="col-start-1">
        <Check />
      </Menu.CheckboxItemIndicator>
      <span className="col-start-2">{children}</span>
    </Menu.CheckboxItem>
  );
}

export namespace MenuRadioGroup {
  export interface Props extends Menu.RadioGroup.Props {}
}
export function MenuRadioGroup(props: MenuRadioGroup.Props) {
  return <Menu.RadioGroup data-slot="menu-radio-group" {...props} />;
}

export namespace MenuRadioItem {
  export interface Props extends Menu.RadioItem.Props {}
}
export function MenuRadioItem({ className, children, ...props }: MenuRadioItem.Props) {
  return (
    <Menu.RadioItem
      data-slot="menu-radio-item"
      className={cn(
        "grid in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default grid-cols-[1rem_1fr] items-center gap-2 rounded-sm py-1 ps-2 pe-4 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent-a3 data-highlighted:text-accent-12 data-disabled:opacity-64 sm:text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      <Menu.RadioItemIndicator className="col-start-1">
        <Check />
      </Menu.RadioItemIndicator>
      <span className="col-start-2">{children}</span>
    </Menu.RadioItem>
  );
}

export namespace MenuGroupLabel {
  export interface Variant {
    inset: boolean;
  }
  export interface Props extends Menu.GroupLabel.Props, Partial<Variant> {}
}
export function MenuGroupLabel({ className, inset, ...props }: MenuGroupLabel.Props) {
  return (
    <Menu.GroupLabel
      data-slot="menu-label"
      data-inset={inset}
      className={cn(
        "px-2 py-1.5 font-medium text-muted-foreground text-xs data-inset:ps-9 sm:data-inset:ps-8",
        className,
      )}
      {...props}
    />
  );
}

export namespace MenuSeparator {
  export interface Props extends Menu.Separator.Props {}
}
export function MenuSeparator({ className, ...props }: MenuSeparator.Props) {
  return (
    <Menu.Separator
      data-slot="menu-separator"
      className={cn("mx-2 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

export namespace MenuShortcut {
  export interface Props extends React.ComponentProps<"span"> {}
}
export function MenuShortcut({ className, ...props }: MenuShortcut.Props) {
  return (
    <span
      data-slot="menu-shortcut"
      className={cn(
        "ms-auto text-muted-foreground/64 text-xs tracking-widest",
        className,
      )}
      {...props}
    />
  );
}

export namespace MenuSub {
  export interface Props extends Menu.SubmenuRoot.Props {}
}
export function MenuSub(props: MenuSub.Props) {
  return <Menu.SubmenuRoot data-slot="menu-sub" {...props} />;
}

export namespace MenuSubTrigger {
  export interface Variant {
    inset: boolean;
  }
  export interface Props extends Menu.SubmenuTrigger.Props, Partial<Variant> {}
}
export function MenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuSubTrigger.Props) {
  return (
    <Menu.SubmenuTrigger
      data-slot="menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "flex items-center gap-2 rounded-sm px-2 py-1 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent-a3 data-inset:ps-8 data-highlighted:text-accent-12 data-disabled:opacity-64 sm:text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRight className="ms-auto" />
    </Menu.SubmenuTrigger>
  );
}

export namespace MenuSubPopup {
  export interface Variant {
    align: Menu.Positioner.Props["align"];
    sideOffset: Menu.Positioner.Props["sideOffset"];
    alignOffset: Menu.Positioner.Props["alignOffset"];
  }
  export interface Props extends Menu.Popup.Props, Partial<Variant> {}
}
export function MenuSubPopup({
  className,
  sideOffset = 0,
  alignOffset = -4,
  align = "start",
  ...props
}: MenuSubPopup.Props) {
  return (
    <MenuPopup
      className={className}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      data-slot="menu-sub-content"
      {...props}
    />
  );
}
