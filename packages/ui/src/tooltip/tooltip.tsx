import { Tooltip } from "@base-ui-components/react";
import { cn } from "../cn";

export namespace TooltipProvider {
  export interface Props extends Tooltip.Provider.Props {}
}
export const TooltipProvider = Tooltip.Provider;

export namespace TooltipRoot {
  export interface Props extends Tooltip.Root.Props {}
}
export const TooltipRoot = Tooltip.Root;

export namespace TooltipTrigger {
  export interface Props extends Tooltip.Trigger.Props {}
}
export function TooltipTrigger(props: TooltipTrigger.Props) {
  return <Tooltip.Trigger data-slot="tooltip-trigger" {...props} />;
}

export namespace TooltipPopup {
  export interface Variant {
    align: Tooltip.Positioner.Props["align"];
    side: Tooltip.Positioner.Props["side"];
    sideOffset: Tooltip.Positioner.Props["sideOffset"];
  }
  export interface Props extends Tooltip.Popup.Props, Partial<Variant> {}
}
export function TooltipPopup({
  className,
  align = "center",
  sideOffset = 4,
  side = "top",
  children,
  ...props
}: TooltipPopup.Props) {
  return (
    <Tooltip.Portal>
      <Tooltip.Positioner
        data-slot="tooltip-positioner"
        className="z-50"
        sideOffset={sideOffset}
        align={align}
        side={side}
      >
        <Tooltip.Popup
          data-slot="tooltip-content"
          className={cn(
            "relative flex w-fit origin-(--transform-origin) text-balance rounded-md border bg-popover bg-clip-padding px-2 py-1 text-popover-foreground text-xs transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 data-instant:duration-0",
            className,
          )}
          {...props}
        >
          {children}
        </Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  );
}
