import { mergeProps, useRender } from "@base-ui-components/react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../cn";

export const chipVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap px-2 py-0.5 font-medium text-xs leading-(--leading-compact) transition-color focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-accent-a3 text-accent-11 hover:bg-accent-a4",
        info: "bg-info-a3 text-info-11 hover:bg-info-a4",
        success: "bg-success-a3 text-success-11 hover:bg-success-a4",
        warning: "bg-warning-a3 text-warning-11 hover:bg-warning-a4",
        danger: "bg-danger-a3 text-danger-11 hover:bg-danger-a4",
        outline:
          "relative border bg-surface-3 text-surface-12 shadow-xs before:size-2 before:rounded-full before:bg-accent-9 before:content-[''] hover:bg-surface-4",
      },
      rounded: {
        true: "rounded-full",
        false: "rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      rounded: false,
    },
  },
);

export namespace Chip {
  export interface Variants extends VariantProps<typeof chipVariants> {}
  export interface Props extends useRender.ComponentProps<"span">, Partial<Variants> {}
}

export function Chip({ render, variant, rounded, className, ...props }: Chip.Props) {
  const typeValue = render ? undefined : "span";
  const defaultProps = {
    "data-slot": "chip",
    className: cn(chipVariants({ variant, rounded, className })),
    type: typeValue,
  };

  return useRender({
    defaultTagName: "span",
    render,
    props: mergeProps<"span">(defaultProps, props),
  });
}
