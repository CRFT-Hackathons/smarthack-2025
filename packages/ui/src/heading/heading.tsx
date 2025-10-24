import { mergeProps, useRender } from "@base-ui-components/react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../cn";

const headingVariants = cva("m-0", {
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

export namespace Heading {
  export type Variant = VariantProps<typeof headingVariants>;

  type TagProps =
    | ({ as?: "h1" } & useRender.ComponentProps<"h1">)
    | ({ as: "h2" } & useRender.ComponentProps<"h2">)
    | ({ as: "h3" } & useRender.ComponentProps<"h3">)
    | ({ as: "h4" } & useRender.ComponentProps<"h4">)
    | ({ as: "h5" } & useRender.ComponentProps<"h5">)
    | ({ as: "h6" } & useRender.ComponentProps<"h6">);

  export type Props = TagProps & Partial<Variant>;
}

export function Heading({
  as = "h1",
  render,
  className,
  size,
  leading,
  weight,
  font,
  contrast,
  ...props
}: Heading.Props) {
  const typeValue = render ? undefined : as;
  const defaultProps = {
    className: cn(headingVariants({ size, leading, weight, font, contrast, className })),
    type: typeValue,
  };

  return useRender({
    defaultTagName: as,
    render,
    props: mergeProps<typeof as>(defaultProps, props),
  });
}
