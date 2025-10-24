import { Popover } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace PopoverRoot {
  export interface Props extends Popover.Root.Props {}
}
export const PopoverRoot = Popover.Root;

export namespace PopoverTrigger {
  export interface Props extends Popover.Trigger.Props {}
}
export function PopoverTrigger(props: PopoverTrigger.Props) {
  return <Popover.Trigger data-slot="popover-trigger" {...props} />;
}

export namespace PopoverPopup {
  export interface Variant {
    side: Popover.Positioner.Props["side"];
    align: Popover.Positioner.Props["align"];
    sideOffset: Popover.Positioner.Props["sideOffset"];
  }
  export interface Props extends Popover.Popup.Props, Partial<Variant> {}
}
export function PopoverPopup({
  children,
  className,
  side = "bottom",
  align = "center",
  sideOffset = 4,
  ...props
}: PopoverPopup.Props) {
  return (
    <Popover.Portal>
      <Popover.Positioner
        data-slot="popover-positioner"
        className="z-50"
        side={side}
        sideOffset={sideOffset}
        align={align}
      >
        <span className="relative flex origin-(--transform-origin) rounded-lg border bg-popover bg-clip-padding shadow-lg transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] has-data-starting-style:scale-98 has-data-starting-style:opacity-0 dark:bg-clip-border dark:before:shadow-[0_-1px_--theme(--color-white/8%)]">
          <Popover.Popup
            data-slot="popover-content"
            className={cn(
              "max-h-(--available-height) min-w-80 overflow-y-auto p-4",
              className,
            )}
            {...props}
          >
            {children}
          </Popover.Popup>
        </span>
      </Popover.Positioner>
    </Popover.Portal>
  );
}

export namespace PopoverClose {
  export interface Props extends Popover.Close.Props {}
}
export function PopoverClose(props: PopoverClose.Props) {
  return <Popover.Close data-slot="popover-close" {...props} />;
}

export namespace PopoverTitle {
  export interface Props extends Popover.Title.Props {}
}
export function PopoverTitle({ className, ...props }: PopoverTitle.Props) {
  return (
    <Popover.Title
      data-slot="popover-title"
      className={cn("font-semibold text-lg leading-none", className)}
      {...props}
    />
  );
}

export namespace PopoverDescription {
  export interface Props extends Popover.Description.Props {}
}
export function PopoverDescription({ className, ...props }: PopoverDescription.Props) {
  return (
    <Popover.Description
      data-slot="popover-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}
