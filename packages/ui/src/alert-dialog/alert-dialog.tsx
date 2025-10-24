import { AlertDialog } from "@base-ui-components/react/alert-dialog";

import { cn } from "../cn";

export namespace AlertDialogRoot {
  export interface Props extends AlertDialog.Root.Props {}
}
export function AlertDialogRoot(props: AlertDialogRoot.Props) {
  return <AlertDialog.Root data-slot="alert-dialog" {...props} />;
}

export namespace AlertDialogTrigger {
  export interface Props extends AlertDialog.Trigger.Props {}
}
export function AlertDialogTrigger(props: AlertDialogTrigger.Props) {
  return <AlertDialog.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

export namespace AlertDialogPortal {
  export interface Props extends AlertDialog.Portal.Props {}
}
export function AlertDialogPortal(props: AlertDialogPortal.Props) {
  return <AlertDialog.Portal {...props} />;
}

export namespace AlertDialogBackdrop {
  export interface Props extends AlertDialog.Backdrop.Props {}
}
export function AlertDialogBackdrop({ className, ...props }: AlertDialogBackdrop.Props) {
  return (
    <AlertDialog.Backdrop
      data-slot="alert-dialog-backdrop"
      className={cn(
        "fixed inset-0 z-50 bg-black/32 backdrop-blur-sm transition-all duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export namespace AlertDialogPopup {
  export interface Props extends AlertDialog.Popup.Props {}
}
export function AlertDialogPopup({ className, ...props }: AlertDialogPopup.Props) {
  return (
    <AlertDialogPortal>
      <AlertDialogBackdrop />
      <div className="fixed inset-0 z-50">
        <div className="flex h-[100dvh] flex-col items-center overflow-hidden pt-6 max-sm:before:flex-1 sm:overflow-y-auto sm:p-4 sm:after:flex-1 sm:before:basis-[20vh]">
          <AlertDialog.Popup
            data-slot="alert-dialog-popup"
            className={cn(
              "sm:-translate-y-[calc(1.25rem*var(--nested-dialogs))] row-start-2 grid w-full min-w-0 origin-top gap-4 border bg-popover bg-clip-padding p-6 text-popover-foreground shadow-lg transition-[scale,opacity,translate] duration-200 ease-in-out will-change-transform data-ending-style:opacity-0 data-starting-style:opacity-0 max-sm:overflow-y-auto max-sm:border-none max-sm:opacity-[calc(1-min(var(--nested-dialogs),1))] max-sm:data-ending-style:translate-y-4 max-sm:data-starting-style:translate-y-4 sm:max-w-lg sm:scale-[calc(1-0.1*var(--nested-dialogs))] sm:rounded-2xl sm:data-ending-style:scale-98 sm:data-starting-style:scale-98 dark:bg-clip-border",
              "relative before:pointer-events-none before:absolute before:inset-0 before:shadow-[0_1px_--theme(--color-black/4%)] max-sm:before:hidden sm:data-nested:data-ending-style:translate-y-8 sm:data-nested:data-starting-style:translate-y-8 sm:before:rounded-[calc(var(--radius-2xl)-1px)] dark:before:shadow-[0_-1px_--theme(--color-white/8%)]",
              className,
            )}
            {...props}
          />
        </div>
      </div>
    </AlertDialogPortal>
  );
}

export namespace AlertDialogHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertDialogHeader({ className, ...props }: AlertDialogHeader.Props) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  );
}

export namespace AlertDialogFooter {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertDialogFooter({ className, ...props }: AlertDialogFooter.Props) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export namespace AlertDialogTitle {
  export interface Props extends AlertDialog.Title.Props {}
}
export function AlertDialogTitle({ className, ...props }: AlertDialogTitle.Props) {
  return (
    <AlertDialog.Title
      data-slot="alert-dialog-title"
      className={cn("font-semibold text-lg", className)}
      {...props}
    />
  );
}

export namespace AlertDialogDescription {
  export interface Props extends AlertDialog.Description.Props {}
}
export function AlertDialogDescription({
  className,
  ...props
}: AlertDialogDescription.Props) {
  return (
    <AlertDialog.Description
      data-slot="alert-dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export namespace AlertDialogClose {
  export interface Props extends AlertDialog.Close.Props {}
}
export function AlertDialogClose(props: AlertDialogClose.Props) {
  return <AlertDialog.Close data-slot="alert-dialog-close" {...props} />;
}
