import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";

import { cn } from "../cn";

const alertVariants = cva(
  "relative grid w-full items-start gap-x-2 gap-y-0.5 rounded-xl border px-3.5 py-3 text-card-foreground text-sm has-[>svg]:has-data-[slot=alert-action]:grid-cols-[calc(var(--spacing)*4)_1fr_auto] has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:gap-x-2 [&>svg]:h-[1lh] [&>svg]:w-4",
  {
    variants: {
      variant: {
        default: "bg-surface-a2 [&>svg]:text-muted-foreground",
        info: "border-info-6 bg-info-a3 text-info-12",
        success: "border-success-6 bg-success-a3 text-success-12",
        warning: "border-warning-6 bg-warning-a3 text-warning-12",
        error: "border-danger-6 bg-danger-a3 text-danger-12",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export namespace AlertRoot {
  export interface Variant extends VariantProps<typeof alertVariants> {}
  export interface Props extends React.ComponentProps<"div">, Partial<Variant> {}
}
export function AlertRoot({ className, variant, ...props }: AlertRoot.Props) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

export namespace AlertTitle {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertTitle({ className, ...props }: AlertTitle.Props) {
  return (
    <div
      data-slot="alert-title"
      className={cn("font-medium [svg~&]:col-start-2", className)}
      {...props}
    />
  );
}

export namespace AlertDescription {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertDescription({ className, ...props }: AlertDescription.Props) {
  return (
    <div
      data-slot="alert-description"
      className={cn("flex flex-col gap-2.5 [svg~&]:col-start-2", className)}
      {...props}
    />
  );
}

export namespace AlertAction {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function AlertAction({ className, ...props }: AlertAction.Props) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "flex gap-1 max-sm:col-start-2 max-sm:mt-2 sm:row-start-1 sm:row-end-3 sm:self-center sm:[[data-slot=alert-description]~&]:col-start-2 sm:[[data-slot=alert-title]~&]:col-start-2 sm:[svg~&]:col-start-2 sm:[svg~[data-slot=alert-description]~&]:col-start-3 sm:[svg~[data-slot=alert-title]~&]:col-start-3",
        className,
      )}
      {...props}
    />
  );
}
