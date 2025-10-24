import { PreviewCard } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace PreviewCardRoot {
  export interface Props extends PreviewCard.Root.Props {}
}
export const PreviewCardRoot = PreviewCard.Root;

export namespace PreviewCardTrigger {
  export interface Props extends PreviewCard.Trigger.Props {}
}
export function PreviewCardTrigger(props: PreviewCardTrigger.Props) {
  return <PreviewCard.Trigger data-slot="preview-card-trigger" {...props} />;
}

export namespace PreviewCardPopup {
  export interface Variant {
    align: PreviewCard.Positioner.Props["align"];
    sideOffset: PreviewCard.Positioner.Props["sideOffset"];
  }
  export interface Props extends PreviewCard.Popup.Props, Partial<Variant> {}
}
export function PreviewCardPopup({
  className,
  children,
  align = "center",
  sideOffset = 4,
  ...props
}: PreviewCardPopup.Props) {
  return (
    <PreviewCard.Portal>
      <PreviewCard.Positioner
        data-slot="preview-card-positioner"
        className="z-50"
        sideOffset={sideOffset}
        align={align}
      >
        <PreviewCard.Popup
          data-slot="preview-card-content"
          className={cn(
            "relative flex w-64 origin-(--transform-origin) text-balance rounded-lg border bg-popover bg-clip-padding p-4 text-popover-foreground text-sm shadow-lg transition-[scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:bg-clip-border dark:before:shadow-[0_-1px_--theme(--color-white/8%)]",
            className,
          )}
          {...props}
        >
          {children}
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  );
}
