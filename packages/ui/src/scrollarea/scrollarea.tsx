import { ScrollArea } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace ScrollAreaRoot {
  export interface Variant {
    orientation: "horizontal" | "vertical" | "both";
  }
  export interface Props extends ScrollArea.Root.Props, Partial<Variant> {}
}
export function ScrollAreaRoot({
  className,
  children,
  orientation,
  ...props
}: ScrollAreaRoot.Props) {
  return (
    <ScrollArea.Root className="min-h-0" {...props}>
      <ScrollArea.Viewport
        data-slot="scroll-area-viewport"
        className={cn(
          "size-full overscroll-contain rounded-[inherit] outline-none transition-[box-shadow] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
          className,
        )}
      >
        {children}
      </ScrollArea.Viewport>
      {orientation === "both" ? (
        <>
          <ScrollAreaBar orientation="vertical" />
          <ScrollAreaBar orientation="horizontal" />
        </>
      ) : (
        <ScrollAreaBar orientation={orientation} />
      )}
      <ScrollArea.Corner data-slot="scroll-area-corner" />
    </ScrollArea.Root>
  );
}

export namespace ScrollAreaBar {
  export interface Props extends ScrollArea.Scrollbar.Props {}
}
export function ScrollAreaBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaBar.Props) {
  return (
    <ScrollArea.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "m-0.5 flex opacity-0 transition-opacity delay-300 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:flex-col data-hovering:opacity-100 data-scrolling:opacity-100 data-hovering:delay-0 data-scrolling:delay-0 data-hovering:duration-100 data-scrolling:duration-100",
        className,
      )}
      {...props}
    >
      <ScrollArea.Thumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-foreground/20"
      />
    </ScrollArea.Scrollbar>
  );
}
