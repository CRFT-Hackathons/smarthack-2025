import type React from "react";
import { cn } from "../cn";

export namespace CardRoot {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardRoot({ className, ...props }: CardRoot.Props) {
  return (
    <div
      data-slot="card"
      className={cn(
        "relative flex flex-col gap-6 rounded-2xl border bg-card bg-clip-padding py-6 text-card-foreground shadow-xs before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:bg-clip-border dark:before:shadow-[0_-1px_--theme(--color-white/8%)]",
        className,
      )}
      {...props}
    />
  );
}

export namespace CardHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardHeader({ className, ...props }: CardHeader.Props) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className,
      )}
      {...props}
    />
  );
}

export namespace CardTitle {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardTitle({ className, ...props }: CardTitle.Props) {
  return (
    <div
      data-slot="card-title"
      className={cn("font-semibold text-lg leading-none", className)}
      {...props}
    />
  );
}

export namespace CardDescription {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardDescription({ className, ...props }: CardDescription.Props) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export namespace CardAction {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardAction({ className, ...props }: CardAction.Props) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className,
      )}
      {...props}
    />
  );
}

export namespace CardPanel {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardPanel({ className, ...props }: CardPanel.Props) {
  return <div data-slot="card-content" className={cn("px-6", className)} {...props} />;
}

export namespace CardFooter {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function CardFooter({ className, ...props }: CardFooter.Props) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  );
}
