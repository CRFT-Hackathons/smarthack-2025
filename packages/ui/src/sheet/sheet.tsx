import { Dialog as Sheet } from "@base-ui-components/react";
import X from "~icons/iconoir/xmark";

import { cn } from "../cn";

export namespace SheetRoot {
  export interface Props extends Sheet.Root.Props {}
}
export function SheetRoot(props: SheetRoot.Props) {
  return <Sheet.Root data-slot="sheet" {...props} />;
}

export namespace SheetTrigger {
  export interface Props extends Sheet.Trigger.Props {}
}
export function SheetTrigger(props: SheetTrigger.Props) {
  return <Sheet.Trigger data-slot="sheet-trigger" {...props} />;
}

export namespace SheetPortal {
  export interface Props extends Sheet.Portal.Props {}
}
export function SheetPortal(props: SheetPortal.Props) {
  return <Sheet.Portal {...props} />;
}

export namespace SheetClose {
  export interface Props extends Sheet.Close.Props {}
}
export function SheetClose(props: SheetClose.Props) {
  return <Sheet.Close data-slot="sheet-close" {...props} />;
}

export namespace SheetBackdrop {
  export interface Props extends Sheet.Backdrop.Props {}
}
export function SheetBackdrop({ className, ...props }: SheetBackdrop.Props) {
  return (
    <Sheet.Backdrop
      data-slot="sheet-backdrop"
      className={cn(
        "fixed inset-0 z-50 bg-black/32 backdrop-blur-sm transition-all duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export namespace SheetPopup {
  export interface Variant {
    showCloseButton: boolean;
    side: "top" | "right" | "bottom" | "left";
  }
  export interface Props extends Sheet.Popup.Props, Partial<Variant> {}
}
export function SheetPopup({
  className,
  children,
  showCloseButton = true,
  side = "right",
  ...props
}: SheetPopup.Props) {
  return (
    <SheetPortal>
      <SheetBackdrop />
      <Sheet.Popup
        data-slot="sheet-popup"
        className={cn(
          "fixed z-50 flex h-[100dvh] flex-col gap-4 bg-popover text-popover-foreground shadow-lg transition-[opacity,translate] duration-300 ease-in-out will-change-transform",
          side === "right" &&
            "inset-y-0 right-0 h-full w-[calc(100%-(--spacing(12)))] max-w-sm data-ending-style:translate-x-full data-starting-style:translate-x-full",
          side === "left" &&
            "data-ending-style:-translate-x-full data-starting-style:-translate-x-full inset-y-0 left-0 h-full w-[calc(100%-(--spacing(12)))] max-w-sm",
          side === "top" &&
            "data-ending-style:-translate-y-full data-starting-style:-translate-y-full inset-x-0 top-0 h-auto",
          side === "bottom" &&
            "inset-x-0 bottom-0 h-auto data-ending-style:translate-y-full data-starting-style:translate-y-full",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <Sheet.Close className="absolute end-2 top-2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-72 outline-none transition-[color,background-color,box-shadow,opacity] pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0">
            <X />
            <span className="sr-only">Close</span>
          </Sheet.Close>
        )}
      </Sheet.Popup>
    </SheetPortal>
  );
}

export namespace SheetHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function SheetHeader({ className, ...props }: SheetHeader.Props) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    />
  );
}

export namespace SheetFooter {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function SheetFooter({ className, ...props }: SheetFooter.Props) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

export namespace SheetTitle {
  export interface Props extends Sheet.Title.Props {}
}
export function SheetTitle({ className, ...props }: SheetTitle.Props) {
  return (
    <Sheet.Title
      data-slot="sheet-title"
      className={cn("font-semibold", className)}
      {...props}
    />
  );
}

export namespace SheetDescription {
  export interface Props extends Sheet.Description.Props {}
}
export function SheetDescription({ className, ...props }: SheetDescription.Props) {
  return (
    <Sheet.Description
      data-slot="sheet-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}
