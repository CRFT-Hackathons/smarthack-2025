import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type React from "react";

import { cn } from "../cn";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium text-sm outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border border-accent-8 bg-accent text-accent-foreground shadow-xs hover:bg-accent-hover active:bg-accent-active",
        destructive:
          "border border-danger-6 bg-destructive text-danger-contrast shadow-xs hover:bg-destructive-hover active:bg-destructive-hover",
        outline:
          "border bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover active:bg-primary-active",
        secondary:
          "border border-surface-9 bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary-hover active:bg-secondary-active",
        ghost: "text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        link: "text-primary-foreground underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  },
);

export namespace Button {
  export type Variant = VariantProps<typeof buttonVariants>;
  export type Props = React.ComponentProps<"button"> & Variant & { asChild?: boolean };
}
export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: Button.Props) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
