import { Autocomplete } from "@base-ui-components/react";

import ChevronsUpDown from "~icons/iconoir/arrow-separate-vertical";
import X from "~icons/iconoir/xmark";

import { Input, ScrollArea } from "..";
import { cn } from "../cn";

export namespace AutocompleteRoot {
  export interface Props<T> extends Autocomplete.Root.Props<T> {}
}
export const AutocompleteRoot = Autocomplete.Root;

export namespace AutocompleteInput {
  export interface Variant {
    showTrigger: boolean;
    showClear: boolean;
    size: "sm" | "default" | "lg" | number;
  }
  export interface Props
    extends Omit<Autocomplete.Input.Props, "size">,
      Partial<Variant> {}
}
export function AutocompleteInput({
  className,
  showTrigger = false,
  showClear = false,
  size,
  ...props
}: AutocompleteInput.Props) {
  const sizeValue = (size ?? "default") as "sm" | "default" | "lg" | number;

  return (
    <div className="relative w-full">
      <Autocomplete.Input
        data-slot="autocomplete-input"
        className={cn(
          sizeValue === "sm"
            ? "has-[+[data-slot=autocomplete-trigger],+[data-slot=autocomplete-clear]]:*:data-[slot=autocomplete-input]:pe-6.5"
            : "has-[+[data-slot=autocomplete-trigger],+[data-slot=autocomplete-clear]]:*:data-[slot=autocomplete-input]:pe-7",
          className,
        )}
        render={<Input size={sizeValue} />}
        {...props}
      />
      {showTrigger && (
        <AutocompleteTrigger
          className={cn(
            "-translate-y-1/2 absolute top-1/2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-72 outline-none transition-colors pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=autocomplete-clear]]:hidden [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            sizeValue === "sm" ? "end-0" : "end-0.5",
          )}
        >
          <ChevronsUpDown />
        </AutocompleteTrigger>
      )}
      {showClear && (
        <AutocompleteClear
          className={cn(
            "-translate-y-1/2 absolute top-1/2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-72 outline-none transition-colors pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 has-[+[data-slot=autocomplete-clear]]:hidden [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
            sizeValue === "sm" ? "end-0" : "end-0.5",
          )}
        >
          <X />
        </AutocompleteClear>
      )}
    </div>
  );
}

export namespace AutocompletePopup {
  export interface Variant {
    sideOffset: number;
  }
  export interface Props extends Autocomplete.Popup.Props, Partial<Variant> {}
}
export function AutocompletePopup({
  className,
  children,
  sideOffset = 4,
  ...props
}: AutocompletePopup.Props) {
  return (
    <Autocomplete.Portal>
      <Autocomplete.Positioner
        data-slot="autocomplete-positioner"
        className="z-50 select-none"
        sideOffset={sideOffset}
      >
        <span className="relative flex max-h-full origin-(--transform-origin) rounded-lg border bg-popover bg-clip-padding transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-lg has-data-starting-style:scale-98 has-data-starting-style:opacity-0 dark:not-in-data-[slot=group]:bg-clip-border">
          <Autocomplete.Popup
            data-slot="autocomplete-popup"
            className={cn(
              "flex max-h-[min(var(--available-height),23rem)] w-(--anchor-width) max-w-(--available-width) flex-col",
              className,
            )}
            {...props}
          >
            {children}
          </Autocomplete.Popup>
        </span>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  );
}

export namespace AutocompleteItem {
  export interface Props extends Autocomplete.Item.Props {}
}
export function AutocompleteItem({
  className,
  children,
  ...props
}: AutocompleteItem.Props) {
  return (
    <Autocomplete.Item
      data-slot="autocomplete-item"
      className={cn(
        "flex cursor-default select-none items-center rounded-sm px-2 py-1 text-base outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:text-sm",
        className,
      )}
      {...props}
    >
      {children}
    </Autocomplete.Item>
  );
}

export namespace AutocompleteSeparator {
  export interface Props extends Autocomplete.Separator.Props {}
}
export function AutocompleteSeparator({
  className,
  ...props
}: AutocompleteSeparator.Props) {
  return (
    <Autocomplete.Separator
      className={cn("mx-2 my-1 h-px bg-border last:hidden", className)}
      data-slot="autocomplete-separator"
      {...props}
    />
  );
}

export namespace AutocompleteGroup {
  export interface Props extends Autocomplete.Group.Props {}
}
export function AutocompleteGroup({ className, ...props }: AutocompleteGroup.Props) {
  return (
    <Autocomplete.Group data-slot="autocomplete-group" className={className} {...props} />
  );
}

export namespace AutocompleteGroupLabel {
  export interface Props extends Autocomplete.GroupLabel.Props {}
}
export function AutocompleteGroupLabel({
  className,
  ...props
}: AutocompleteGroupLabel.Props) {
  return (
    <Autocomplete.GroupLabel
      className={cn("px-2 py-1.5 font-medium text-muted-foreground text-xs", className)}
      data-slot="autocomplete-group-label"
      {...props}
    />
  );
}

export namespace AutocompleteEmpty {
  export interface Props extends Autocomplete.Empty.Props {}
}
export function AutocompleteEmpty({ className, ...props }: AutocompleteEmpty.Props) {
  return (
    <Autocomplete.Empty
      className={cn("not-empty:p-2 text-center text-muted-foreground text-sm", className)}
      data-slot="autocomplete-empty"
      {...props}
    />
  );
}

export namespace AutocompleteRow {
  export interface Props extends Autocomplete.Row.Props {}
}
export function AutocompleteRow({ className, ...props }: Autocomplete.Row.Props) {
  return (
    <Autocomplete.Row data-slot="autocomplete-row" className={className} {...props} />
  );
}

export namespace AutocompleteValue {
  export interface Props extends Autocomplete.Value.Props {}
}
export function AutocompleteValue(props: AutocompleteValue.Props) {
  return <Autocomplete.Value data-slot="autocomplete-value" {...props} />;
}

export namespace AutocompleteList {
  export interface Props extends Autocomplete.List.Props {}
}
export function AutocompleteList({ className, ...props }: Autocomplete.List.Props) {
  return (
    <ScrollArea.Root className="flex-1">
      <Autocomplete.List
        data-slot="autocomplete-list"
        className={cn(
          "not-empty:scroll-py-1 not-empty:px-1 not-empty:py-1 in-data-has-overflow-y:pe-3",
          className,
        )}
        {...props}
      />
    </ScrollArea.Root>
  );
}

export namespace AutocompleteClear {
  export interface Props extends Autocomplete.Clear.Props {}
}
export function AutocompleteClear({ className, ...props }: Autocomplete.Clear.Props) {
  return (
    <Autocomplete.Clear
      data-slot="autocomplete-clear"
      className={cn(
        "-translate-y-1/2 absolute end-0.5 top-1/2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-72 outline-none transition-[color,background-color,box-shadow,opacity] pointer-coarse:after:absolute pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      <X />
    </Autocomplete.Clear>
  );
}

export namespace AutocompleteStatus {
  export interface Props extends Autocomplete.Status.Props {}
}
export function AutocompleteStatus({ className, ...props }: Autocomplete.Status.Props) {
  return (
    <Autocomplete.Status
      data-slot="autocomplete-status"
      className={cn(
        "px-3 py-2 font-medium text-muted-foreground text-xs empty:m-0 empty:p-0",
        className,
      )}
      {...props}
    />
  );
}

export namespace AutocompleteCollection {
  export interface Props extends Autocomplete.Collection.Props {}
}
export function AutocompleteCollection(props: AutocompleteCollection.Props) {
  return <Autocomplete.Collection data-slot="autocomplete-collection" {...props} />;
}

export namespace AutocompleteTrigger {
  export interface Props extends Autocomplete.Trigger.Props {}
}
export function AutocompleteTrigger({ className, ...props }: AutocompleteTrigger.Props) {
  return (
    <Autocomplete.Trigger
      data-slot="autocomplete-trigger"
      className={className}
      {...props}
    />
  );
}
