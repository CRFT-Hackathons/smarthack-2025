import { Select } from "@base-ui-components/react";

import ChevronDown from "~icons/iconoir/arrow-down";
import ChevronsUpDown from "~icons/iconoir/arrow-separate-vertical";
import ChevronUp from "~icons/iconoir/arrow-up";
import Check from "~icons/iconoir/check";

import { cn } from "../cn";

export namespace SelectRoot {
  export interface Props<Value, Multiple extends boolean | undefined = false>
    extends Select.Root.Props<Value, Multiple> {}
}
export const SelectRoot = Select.Root;

export namespace SelectTrigger {
  export interface Variant {
    size: "sm" | "default" | "lg";
  }
  export interface Props extends Select.Trigger.Props, Partial<Variant> {}
}
export function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectTrigger.Props) {
  return (
    <Select.Trigger
      data-slot="select-trigger"
      className={cn(
        "relative inline-flex w-full min-w-36 select-none items-center justify-between gap-2 rounded-md border border-input bg-primary bg-clip-padding px-[calc(--spacing(3)-1px)] py-[calc(--spacing(1.5)-1px)] in-data-[slot=field]:not-data-filled:text-muted-foreground text-base/5 shadow-xs outline-none ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] not-data-disabled:not-focus-visible:not-aria-invalid:not-data-pressed:before:shadow-[0_1px_--theme(--color-black/4%)] pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 focus-visible:border-ring focus-visible:ring-[3px] aria-invalid:border-danger-9 focus-visible:aria-invalid:ring-danger-a3 data-disabled:pointer-events-none data-disabled:opacity-64 sm:text-sm [&:is([data-disabled],:focus-visible,[aria-invalid],[data-pressed])]:shadow-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        size === "sm" &&
          "gap-1.5 px-[calc(--spacing(2.5)-1px)] py-[calc(--spacing(1)-1px)]",
        size === "lg" && "py-[calc(--spacing(2)-1px)]",
        className,
      )}
      {...props}
    >
      {children}
      <Select.Icon data-slot="select-icon">
        <ChevronsUpDown className="-me-1 size-4 opacity-72" />
      </Select.Icon>
    </Select.Trigger>
  );
}

export namespace SelectValue {
  export interface Props extends Select.Value.Props {}
}
export function SelectValue({ className, ...props }: SelectValue.Props) {
  return (
    <Select.Value
      data-slot="select-value"
      className={cn("truncate", className)}
      {...props}
    />
  );
}

export namespace SelectPopup {
  export interface Variant {
    sideOffset: Select.Positioner.Props["sideOffset"];
    alignItemWithTrigger: Select.Positioner.Props["alignItemWithTrigger"];
  }
  export interface Props extends Select.Popup.Props, Partial<Variant> {}
}
export function SelectPopup({
  className,
  children,
  sideOffset = 4,
  alignItemWithTrigger = true,
  ...props
}: SelectPopup.Props) {
  return (
    <Select.Portal>
      <Select.Positioner
        data-slot="select-positioner"
        className="z-50 select-none"
        sideOffset={sideOffset}
        alignItemWithTrigger={alignItemWithTrigger}
      >
        <Select.Popup
          data-slot="select-popup"
          className="origin-(--transform-origin) transition-[scale,opacity] has-data-[side=none]:scale-100 has-data-starting-style:scale-98 has-data-starting-style:opacity-0 has-data-[side=none]:transition-none"
          {...props}
        >
          <Select.ScrollUpArrow
            className="top-0 z-50 flex h-6 w-full cursor-default items-center justify-center before:pointer-events-none before:absolute before:inset-x-px before:top-px before:h-[200%] before:rounded-t-[calc(var(--radius-lg)-1px)] before:bg-gradient-to-b before:from-50% before:from-popover"
            data-slot="select-scroll-up-arrow"
          >
            <ChevronUp className="relative size-4" />
          </Select.ScrollUpArrow>
          <span className="relative block h-full rounded-lg border bg-popover bg-clip-padding before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-lg dark:not-in-data-[slot=group]:bg-clip-border">
            <Select.List
              data-slot="select-list"
              className={cn(
                "max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto p-1",
                className,
              )}
            >
              {children}
            </Select.List>
          </span>
          <Select.ScrollDownArrow
            className="bottom-0 z-50 flex h-6 w-full cursor-default items-center justify-center before:pointer-events-none before:absolute before:inset-x-px before:bottom-px before:h-[200%] before:rounded-b-[calc(var(--radius-lg)-1px)] before:bg-gradient-to-t before:from-50% before:from-popover"
            data-slot="select-scroll-down-arrow"
          >
            <ChevronDown className="relative size-4" />
          </Select.ScrollDownArrow>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}

export namespace SelectItem {
  export interface Props extends Select.Item.Props {}
}
export function SelectItem({ className, children, ...props }: SelectItem.Props) {
  return (
    <Select.Item
      data-slot="select-item"
      className={cn(
        "grid in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default grid-cols-[1rem_1fr] items-center gap-2 rounded-sm py-1 ps-2 pe-4 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent-a3 data-highlighted:text-accent-12 data-disabled:opacity-64 sm:text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      <Select.ItemIndicator className="col-start-1">
        <Check />
      </Select.ItemIndicator>
      <Select.ItemText className="col-start-2">{children}</Select.ItemText>
    </Select.Item>
  );
}

export namespace SelectSeparator {
  export interface Props extends Select.Separator.Props {}
}
export function SelectSeparator({ className, ...props }: Select.Separator.Props) {
  return (
    <Select.Separator
      className={cn("mx-2 my-1 h-px bg-border", className)}
      data-slot="select-separator"
      {...props}
    />
  );
}

export namespace SelectGroup {
  export interface Props extends Select.Group.Props {}
}
export function SelectGroup(props: SelectGroup.Props) {
  return <Select.Group data-slot="select-group" {...props} />;
}

export namespace SelectGroupLabel {
  export interface Props extends Select.GroupLabel.Props {}
}
export function SelectGroupLabel(props: SelectGroupLabel.Props) {
  return (
    <Select.GroupLabel
      className="px-2 py-1.5 font-medium text-muted-foreground text-xs"
      data-slot="select-group-label"
      {...props}
    />
  );
}
