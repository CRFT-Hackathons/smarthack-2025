import type React from "react";

import { cn } from "../cn";

export namespace FrameRoot {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FrameRoot({ className, ...props }: FrameRoot.Props) {
  return (
    <div
      data-slot="frame"
      className={cn(
        "relative flex flex-col rounded-2xl border bg-surface-a2 p-1",
        className,
      )}
      {...props}
    />
  );
}

export namespace FramePanel {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FramePanel({ className, ...props }: FramePanel.Props) {
  return (
    <div
      data-slot="frame-panel"
      className={cn(
        "relative not-has-[table]:rounded-xl not-has-[table]:border not-has-[table]:bg-card bg-clip-padding not-has-[table]:p-5 not-has-[table]:shadow-xs before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-xl)-1px)] has-[table]:before:hidden",
        className,
      )}
      {...props}
    />
  );
}

export namespace FrameHeader {
  export interface Props extends React.ComponentProps<"header"> {}
}
export function FrameHeader({ className, ...props }: FrameHeader.Props) {
  return (
    <header
      data-slot="frame-panel-header"
      className={cn("flex flex-col px-5 py-4", className)}
      {...props}
    />
  );
}

export namespace FrameTitle {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FrameTitle({ className, ...props }: FrameTitle.Props) {
  return (
    <div
      data-slot="frame-panel-title"
      className={cn("font-semibold text-sm", className)}
      {...props}
    />
  );
}

export namespace FrameDescription {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FrameDescription({ className, ...props }: FrameDescription.Props) {
  return (
    <div
      data-slot="frame-panel-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export namespace FrameFooter {
  export interface Props extends React.ComponentProps<"footer"> {}
}
export function FrameFooter({ className, ...props }: FrameFooter.Props) {
  return (
    <footer
      data-slot="frame-panel-footer"
      className={cn("flex flex-col gap-1 px-5 py-4", className)}
      {...props}
    />
  );
}
