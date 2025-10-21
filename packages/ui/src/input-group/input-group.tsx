import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";

import { Button, Input, Textarea } from "..";
import { cn } from "../cn";

export namespace InputGroupRoot {
  export type Props = React.ComponentProps<"div">;
}
export function InputGroupRoot({ className, ...props }: InputGroupRoot.Props) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: lgtm
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex w-full items-center overflow-clip rounded-md border border-input shadow-xs outline-none transition-[color,box-shadow]",
        "h-9 min-w-0 bg-primary hover:bg-primary has-[>textarea]:h-auto",

        // Variants based on alignment.
        "has-[>[data-align=inline-start]]:[&>input]:pl-2",
        "has-[>[data-align=inline-end]]:[&>input]:pr-2",
        "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3",

        // Focus state.
        "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-[3px] has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50",

        // Error state.
        "has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40",

        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text select-none items-center justify-center gap-2 py-1.5 font-medium text-muted-foreground text-sm group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
        "inline-end":
          "order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]",
        "block-start":
          "order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3",
        "block-end":
          "order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

export namespace InputGroupAddon {
  export type Variant = VariantProps<typeof inputGroupAddonVariants>;
  export type Props = React.ComponentProps<"div"> & Variant;
}
export function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: InputGroupAddon.Props) {
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: lgtm
    // biome-ignore lint/a11y/useSemanticElements: lgtm
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return;
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      }}
      {...props}
    />
  );
}

const inputGroupButtonVariants = cva("flex items-center gap-2 text-sm shadow-none", {
  variants: {
    size: {
      xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
      sm: "h-8 gap-1.5 rounded-md px-2.5 has-[>svg]:px-2.5",
      "icon-xs": "size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0",
      "icon-sm": "size-8 p-0 has-[>svg]:p-0",
    },
  },
  defaultVariants: {
    size: "xs",
  },
});

export namespace InputGroupButton {
  export type Variant = VariantProps<typeof inputGroupButtonVariants>;
  export type Props = Omit<Button.Props, "size"> & Variant;
}
export function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: InputGroupButton.Props) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}

export namespace InputGroupText {
  export type Props = React.ComponentProps<"span">;
}
export function InputGroupText({ className, ...props }: InputGroupText.Props) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-muted-foreground text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}

export namespace InputGroupInput {
  export type Props = React.ComponentProps<"input">;
}
export function InputGroupInput({ className, ...props }: InputGroupInput.Props) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "flex-1 rounded-none border-0 shadow-none hover:bg-primary focus-visible:ring-0 active:bg-primary",
        className,
      )}
      {...props}
    />
  );
}

export namespace InputGroupTextarea {
  export type Props = React.ComponentProps<"textarea">;
}
export function InputGroupTextarea({ className, ...props }: InputGroupTextarea.Props) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 py-3 shadow-none hover:bg-primary focus-visible:ring-0 active:bg-primary",
        className,
      )}
      {...props}
    />
  );
}
