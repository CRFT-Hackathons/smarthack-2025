import { mergeProps, useRender } from "@base-ui-components/react";
import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";

import { cn } from "../cn";

export const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border bg-clip-padding font-medium text-sm outline-none transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-64 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-accent-8 bg-accent text-accent-foreground shadow-accent/24 shadow-xs hover:bg-accent-hover [&:is(:active,[data-pressed])]:bg-accent-active [&:is(:disabled,:active,[data-pressed])]:shadow-none",
        outline:
          "bg-primary text-primary-foreground shadow-primary/24 shadow-xs hover:bg-primary-hover [&:is(:active,[data-pressed])]:bg-primary-active [&:is(:disabled,:active,[data-pressed])]:shadow-none",
        secondary:
          "border-surface-9 bg-secondary text-secondary-foreground hover:bg-secondary-hover [&:is(:active,[data-pressed])]:bg-secondary-active",
        destructive:
          "border-danger-8 bg-destructive text-danger-contrast shadow-destructive/24 shadow-xs hover:bg-destructive-hover [&:is(:active,[data-pressed])]:bg-destructive-active [&:is(:disabled,:active,[data-pressed])]:shadow-none",
        "destructive-outline":
          "border-border bg-primary text-danger-11 shadow-xs [&:is(:disabled,:active,[data-pressed])]:shadow-none [&:is(:hover,[data-pressed])]:bg-primary-hover",
        ghost:
          "border-transparent hover:bg-primary-hover [&:is(:active,[data-pressed])]:bg-primary-active",
        link: "border-transparent underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-8 px-[calc(--spacing(3)-1px)] py-[calc(--spacing(1.5)-1px)]",
        xs: "min-h-6 gap-1 rounded-md px-[calc(--spacing(2)-1px)] py-[calc(--spacing(1)-1px)] text-xs before:rounded-[calc(var(--radius-md)-1px)] [&_svg:not([class*='size-'])]:size-3",
        sm: "min-h-7 gap-1.5 px-[calc(--spacing(2.5)-1px)] py-[calc(--spacing(1)-1px)]",
        lg: "min-h-9 px-[calc(--spacing(3.5)-1px)] py-[calc(--spacing(2)-1px)]",
        xl: "min-h-10 px-[calc(--spacing(4)-1px)] py-[calc(--spacing(2)-1px)] text-base [&_svg:not([class*='size-'])]:size-4.5",
        icon: "size-8",
        "icon-sm": "size-7",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  },
);

export namespace Button {
  export interface Variant {
    variant: VariantProps<typeof buttonVariants>["variant"];
    size: VariantProps<typeof buttonVariants>["size"];
  }
  export interface Props extends useRender.ComponentProps<"button">, Partial<Variant> {}
}
export function Button({ className, variant, size, render, ...props }: Button.Props) {
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] = render
    ? undefined
    : "button";

  const defaultProps = {
    "data-slot": "button",
    className: cn(buttonVariants({ variant, size, className })),
    type: typeValue,
  };

  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(defaultProps, props),
  });
}
