import { Combobox } from "@base-ui-components/react";
import React from "react";

import ChevronsUpDown from "~icons/iconoir/arrow-separate-vertical";
import Check from "~icons/iconoir/check";
import X from "~icons/iconoir/xmark";

import { Input, ScrollArea } from "..";
import { cn } from "../cn";

const ComboboxContext = React.createContext<{
  chipsRef: React.RefObject<HTMLDivElement | null> | null;
  multiple: boolean;
}>({
  chipsRef: null,
  multiple: false,
});

export namespace ComboboxRoot {
  export interface Props<
    ItemValue,
    SelectedValue = ItemValue,
    Multiple extends boolean | undefined = false,
  > extends Combobox.Root.Props<ItemValue, SelectedValue, Multiple> {}
}
export function ComboboxRoot<
  ItemValue,
  SelectedValue = ItemValue,
  Multiple extends boolean | undefined = false,
>(props: ComboboxRoot.Props<ItemValue, SelectedValue, Multiple>) {
  const chipsRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <ComboboxContext.Provider value={{ chipsRef, multiple: !!props.multiple }}>
      <Combobox.Root {...props} />
    </ComboboxContext.Provider>
  );
}

export namespace ComboboxInput {
  export interface Variant {
    showTrigger: boolean;
    showClear: boolean;
    size: "sm" | "default" | "lg" | number;
  }
  export interface Props extends Omit<Combobox.Input.Props, "size">, Partial<Variant> {}
}
export function ComboboxInput({
  className,
  showTrigger = true,
  showClear = false,
  size,
  ...props
}: ComboboxInput.Props) {
  const ctx = React.useContext(ComboboxContext);
  const sizeValue = (size ?? "default") as "sm" | "default" | "lg" | number;

  if (ctx.multiple) {
    return (
      <Combobox.Input
        data-slot="combobox-input"
        className={cn(
          "min-w-12 flex-1 text-base/5 outline-none sm:text-sm [[data-slot=combobox-chip]+&]:ps-0.5",
          sizeValue === "sm" ? "ps-1.5" : "ps-2",
          className,
        )}
        data-size={typeof sizeValue === "string" ? sizeValue : undefined}
        size={typeof sizeValue === "number" ? sizeValue : undefined}
        {...props}
      />
    );
  }

  return (
    <div className="relative w-full has-disabled:opacity-64">
      <Combobox.Input
        data-slot="combobox-input"
        className={cn(
          sizeValue === "sm"
            ? "has-[+[data-slot=combobox-trigger],+[data-slot=combobox-clear]]:*:data-[slot=combobox-input]:pe-6.5"
            : "has-[+[data-slot=combobox-trigger],+[data-slot=combobox-clear]]:*:data-[slot=combobox-input]:pe-7",
          className,
        )}
        render={<Input size={sizeValue} className="has-disabled:opacity-100" />}
        {...props}
      />
      {showTrigger && (
        <ComboboxTrigger
          className={cn(
            "-translate-y-1/2 absolute top-1/2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-72 outline-none transition-opacity pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=combobox-clear]]:hidden [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            sizeValue === "sm" ? "end-0" : "end-0.5",
          )}
        >
          <ChevronsUpDown />
        </ComboboxTrigger>
      )}
      {showClear && (
        <ComboboxClear
          className={cn(
            "-translate-y-1/2 absolute top-1/2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-72 outline-none transition-opacity pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=combobox-clear]]:hidden [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            sizeValue === "sm" ? "end-0" : "end-0.5",
          )}
        >
          <X />
        </ComboboxClear>
      )}
    </div>
  );
}

export namespace ComboboxTrigger {
  export interface Props extends Combobox.Trigger.Props {}
}
export function ComboboxTrigger(props: ComboboxTrigger.Props) {
  return <Combobox.Trigger data-slot="combobox-trigger" {...props} />;
}

export namespace ComboboxPopup {
  export interface Variant {
    sideOffset: number;
  }
  export interface Props extends Combobox.Popup.Props, Partial<Variant> {}
}
export function ComboboxPopup({
  className,
  children,
  sideOffset = 4,
  ...props
}: ComboboxPopup.Props) {
  const ctx = React.useContext(ComboboxContext);

  return (
    <Combobox.Portal>
      <Combobox.Positioner
        data-slot="combobox-positioner"
        className="z-50 select-none"
        sideOffset={sideOffset}
        anchor={ctx.chipsRef}
      >
        <span className="relative flex max-h-full origin-(--transform-origin) rounded-lg border bg-popover bg-clip-padding transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-lg has-data-starting-style:scale-98 has-data-starting-style:opacity-0 dark:not-in-data-[slot=group]:bg-clip-border">
          <Combobox.Popup
            data-slot="combobox-popup"
            className={cn(
              "flex max-h-[min(var(--available-height),23rem)] w-(--anchor-width) max-w-(--available-width) flex-col",
              className,
            )}
            {...props}
          >
            {children}
          </Combobox.Popup>
        </span>
      </Combobox.Positioner>
    </Combobox.Portal>
  );
}

export namespace ComboboxItem {
  export interface Props extends Combobox.Item.Props {}
}
export function ComboboxItem({ className, children, ...props }: ComboboxItem.Props) {
  return (
    <Combobox.Item
      data-slot="combobox-item"
      className={cn(
        "grid in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default grid-cols-[1rem_1fr] items-center gap-2 rounded-sm py-1 ps-2 pe-4 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent-a3 data-highlighted:text-accent-12 data-disabled:opacity-64 sm:text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      <Combobox.ItemIndicator className="col-start-1">
        <Check />
      </Combobox.ItemIndicator>
      <div className="col-start-2">{children}</div>
    </Combobox.Item>
  );
}

export namespace ComboboxSeparator {
  export interface Props extends Combobox.Separator.Props {}
}
export function ComboboxSeparator({ className, ...props }: ComboboxSeparator.Props) {
  return (
    <Combobox.Separator
      className={cn("mx-2 my-1 h-px bg-border last:hidden", className)}
      data-slot="combobox-separator"
      {...props}
    />
  );
}

export namespace ComboboxGroup {
  export interface Props extends Combobox.Group.Props {}
}
export function ComboboxGroup(props: ComboboxGroup.Props) {
  return <Combobox.Group data-slot="combobox-group" {...props} />;
}

export namespace ComboboxGroupLabel {
  export interface Props extends Combobox.GroupLabel.Props {}
}
export function ComboboxGroupLabel({ className, ...props }: ComboboxGroupLabel.Props) {
  return (
    <Combobox.GroupLabel
      className={cn("px-2 py-1.5 font-medium text-muted-foreground text-xs", className)}
      data-slot="combobox-group-label"
      {...props}
    />
  );
}

export namespace ComboboxEmpty {
  export interface Props extends Combobox.Empty.Props {}
}
export function ComboboxEmpty({ className, ...props }: ComboboxEmpty.Props) {
  return (
    <Combobox.Empty
      className={cn("not-empty:p-2 text-center text-muted-foreground text-sm", className)}
      data-slot="combobox-empty"
      {...props}
    />
  );
}

export namespace ComboboxRow {
  export interface Props extends Combobox.Row.Props {}
}
export function ComboboxRow(props: ComboboxRow.Props) {
  return <Combobox.Row data-slot="combobox-row" {...props} />;
}

export namespace ComboboxValue {
  export interface Props extends Combobox.Value.Props {}
}
export function ComboboxValue(props: ComboboxValue.Props) {
  return <Combobox.Value data-slot="combobox-value" {...props} />;
}

export namespace ComboboxList {
  export interface Props extends Combobox.List.Props {}
}
export function ComboboxList({ className, ...props }: ComboboxList.Props) {
  return (
    <ScrollArea.Root className="flex-1">
      <Combobox.List
        data-slot="combobox-list"
        className={cn(
          "not-empty:scroll-py-1 not-empty:px-1 not-empty:py-1 in-data-has-overflow-y:pe-3",
          className,
        )}
        {...props}
      />
    </ScrollArea.Root>
  );
}

export namespace ComboboxClear {
  export interface Props extends Combobox.Clear.Props {}
}
export function ComboboxClear(props: ComboboxClear.Props) {
  return <Combobox.Clear data-slot="combobox-clear" {...props} />;
}

export namespace ComboboxStatus {
  export interface Props extends Combobox.Status.Props {}
}
export function ComboboxStatus({ className, ...props }: ComboboxStatus.Props) {
  return (
    <Combobox.Status
      data-slot="combobox-status"
      className={cn(
        "px-3 py-2 font-medium text-muted-foreground text-xs empty:m-0 empty:p-0",
        className,
      )}
      {...props}
    />
  );
}

export namespace ComboboxCollection {
  export interface Props extends Combobox.Collection.Props {}
}
export function ComboboxCollection(props: ComboboxCollection.Props) {
  return <Combobox.Collection data-slot="combobox-collection" {...props} />;
}

export namespace ComboboxChips {
  export interface Props extends Combobox.Chips.Props {}
}
export function ComboboxChips({ className, ...props }: ComboboxChips.Props) {
  const ctx = React.useContext(ComboboxContext);

  return (
    <Combobox.Chips
      ref={ctx.chipsRef}
      data-slot="combobox-chips"
      className={cn(
        "relative inline-flex min-h-8 w-full flex-wrap gap-1 rounded-md border border-input bg-primary bg-clip-padding p-[calc(--spacing(1)-1px)] text-base/5 shadow-xs outline-none ring-ring/24 transition-shadow *:min-h-6 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] not-has-disabled:not-focus-within:not-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] focus-within:border-ring focus-within:ring-[3px] has-disabled:pointer-events-none has-data-[size=lg]:min-h-9 has-data-[size=sm]:min-h-7 has-aria-invalid:border-destructive-8 has-disabled:opacity-64 focus-within:has-aria-invalid:ring-destructive-a3 has-data-[size=lg]:*:min-h-7 has-data-[size=sm]:*:min-h-5 sm:text-sm [&:has(:disabled,:focus-within,[aria-invalid])]:shadow-none",
        className,
      )}
      {...props}
    />
  );
}

export namespace ComboboxChip {
  export interface Props extends Combobox.Chip.Props {}
}
export function ComboboxChip({ children, ...props }: ComboboxChip.Props) {
  return (
    <Combobox.Chip
      data-slot="combobox-chip"
      className="flex items-center rounded-full border border-accent-8 bg-accent-a3 ps-2 font-medium text-accent-12 text-xs outline-none"
      {...props}
    >
      {children}
      <ComboboxChipRemove />
    </Combobox.Chip>
  );
}

export function ComboboxChipRemove(props: Combobox.ChipRemove.Props) {
  return (
    <Combobox.ChipRemove
      data-slot="combobox-chip-remove"
      className="h-full shrink-0 cursor-pointer px-1.5 opacity-72 hover:opacity-100 [&_svg:not([class*='size-'])]:size-3.5"
      aria-label="Remove"
      {...props}
    >
      <X />
    </Combobox.ChipRemove>
  );
}
