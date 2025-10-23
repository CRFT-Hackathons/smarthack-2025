import { Dialog } from "@base-ui-components/react";
import X from "~icons/iconoir/xmark";

import { cn } from "../cn";

export namespace DialogRoot {
  export interface Props extends Dialog.Root.Props {}
}
export const DialogRoot = Dialog.Root;

export namespace DialogTrigger {
  export interface Props extends Dialog.Trigger.Props {}
}
export function DialogTrigger(props: DialogTrigger.Props) {
  return <Dialog.Trigger data-slot="dialog-trigger" {...props} />;
}

export namespace DialogPortal {
  export interface Props extends Dialog.Portal.Props {}
}
export function DialogPortal(props: DialogPortal.Props) {
  return <Dialog.Portal {...props} />;
}

export namespace DialogClose {
  export interface Props extends Dialog.Close.Props {}
}
export function DialogClose(props: DialogClose.Props) {
  return <Dialog.Close data-slot="dialog-close" {...props} />;
}

export namespace DialogBackdrop {
  export interface Props extends Dialog.Backdrop.Props {}
}
export function DialogBackdrop({ className, ...props }: DialogBackdrop.Props) {
  return (
    <Dialog.Backdrop
      data-slot="dialog-backdrop"
      className={cn(
        "fixed inset-0 z-50 bg-black/32 backdrop-blur-sm transition-all duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export namespace DialogPopup {
  export interface Variant {
    showCloseButton: boolean;
  }
  export interface Props extends Dialog.Popup.Props, Partial<Variant> {}
}
export function DialogPopup({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPopup.Props) {
  return (
    <DialogPortal>
      <DialogBackdrop />
      <div className="fixed inset-0 z-50">
        <div className="flex h-[100dvh] flex-col items-center overflow-hidden pt-6 max-sm:before:flex-1 sm:overflow-y-auto sm:p-4 sm:after:flex-1 sm:before:basis-[20vh]">
          <Dialog.Popup
            data-slot="dialog-popup"
            className={cn(
              "sm:-translate-y-[calc(1.25rem*var(--nested-dialogs))] row-start-2 grid w-full min-w-0 origin-top gap-4 border bg-popover bg-clip-padding p-6 text-popover-foreground shadow-lg transition-[scale,opacity,translate] duration-200 ease-in-out will-change-transform data-ending-style:opacity-0 data-starting-style:opacity-0 max-sm:overflow-y-auto max-sm:border-none max-sm:opacity-[calc(1-min(var(--nested-dialogs),1))] max-sm:data-ending-style:translate-y-4 max-sm:data-starting-style:translate-y-4 sm:max-w-lg sm:scale-[calc(1-0.1*var(--nested-dialogs))] sm:rounded-2xl sm:data-ending-style:scale-98 sm:data-starting-style:scale-98 dark:bg-clip-border",
              "relative before:pointer-events-none before:absolute before:inset-0 before:shadow-[0_1px_--theme(--color-black/4%)] max-sm:before:hidden sm:before:rounded-[calc(var(--radius-2xl)-1px)]",
              "sm:data-nested:data-ending-style:translate-y-8 sm:data-nested:data-starting-style:translate-y-8 dark:before:shadow-[0_-1px_--theme(--color-white/8%)]",
              className,
            )}
            {...props}
          >
            {children}
            {showCloseButton && (
              <Dialog.Close className="absolute end-2 top-2 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent opacity-72 outline-none transition-[color,background-color,box-shadow,opacity] pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0">
                <X />
                <span className="sr-only">Close</span>
              </Dialog.Close>
            )}
          </Dialog.Popup>
        </div>
      </div>
    </DialogPortal>
  );
}

export namespace DialogHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function DialogHeader({ className, ...props }: DialogHeader.Props) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1 text-center sm:text-left", className)}
      {...props}
    />
  );
}

export namespace DialogFooter {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function DialogFooter({ className, ...props }: DialogFooter.Props) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "sm:-mx-6 sm:-mb-6 flex flex-col-reverse gap-2 sm:mt-2 sm:flex-row sm:justify-end sm:rounded-b-2xl sm:border-t sm:bg-surface-1 sm:px-6 sm:py-4",
        className,
      )}
      {...props}
    />
  );
}

export namespace DialogTitle {
  export interface Props extends Dialog.Title.Props {}
}
export function DialogTitle({ className, ...props }: DialogTitle.Props) {
  return (
    <Dialog.Title
      data-slot="dialog-title"
      className={cn("font-heading text-xl leading-none", className)}
      {...props}
    />
  );
}

export namespace DialogDescription {
  export interface Props extends Dialog.Description.Props {}
}
export function DialogDescription({ className, ...props }: DialogDescription.Props) {
  return (
    <Dialog.Description
      data-slot="dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}
