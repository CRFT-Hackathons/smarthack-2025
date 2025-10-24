import { mergeProps, useRender } from "@base-ui-components/react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../cn";

const textVariants = cva("m-0", {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-md",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
      "4xl": "text-4xl",
      "5xl": "text-5xl",
      "6xl": "text-6xl",
    },
    leading: {
      compact: "leading-(--leading-compact)",
      normal: "leading-(--leading-normal)",
      large: "leading-(--leading-large)",
      xlarge: "leading-(--leading-xlarge)",
    },

    weight: {
      normal: "font-normal",
      plus: "font-medium",
    },

    font: {
      mono: "font-mono",
      sans: "font-sans",
    },

    contrast: {
      true: "text-surface-12",
      false: "text-surface-11",
    },
  },
  defaultVariants: {
    leading: "normal",
    weight: "normal",
    font: "sans",
    contrast: false,
  },
});

export namespace Text {
  export interface Variant extends VariantProps<typeof textVariants> {}

  type TagProps =
    | ({ as?: "span" } & useRender.ComponentProps<"span">)
    | ({ as: "div" } & useRender.ComponentProps<"div">)
    | ({ as: "p" } & useRender.ComponentProps<"p">)
    | ({ as: "label" } & useRender.ComponentProps<"label">);
  export type Props = TagProps & Partial<Variant>;
}

export function Text({
  as = "span",
  className,
  size,
  leading,
  weight,
  font,
  contrast,
  render,
  ...props
}: Text.Props) {
  const typeValue = render ? undefined : as;
  const defaultProps = {
    className: cn(textVariants({ size, leading, weight, font, contrast, className })),
    type: typeValue,
  };

  return useRender({
    defaultTagName: as,
    render,
    props: mergeProps<typeof as>(defaultProps, props),
  });
}
