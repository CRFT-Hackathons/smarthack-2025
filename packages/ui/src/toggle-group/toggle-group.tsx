import { ToggleGroup } from "@base-ui-components/react";
import type { VariantProps } from "class-variance-authority";
import React from "react";

import { Separator } from "..";
import { cn } from "../cn";
import { Toggle, type toggleVariants } from "../toggle/toggle";

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({
  size: "default",
  variant: "default",
});

export namespace ToggleGroupRoot {
  export interface Variant extends Toggle.Variant {}
  export interface Props extends ToggleGroup.Props, Partial<Variant> {}
}
export function ToggleGroupRoot({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: ToggleGroupRoot.Props) {
  return (
    <ToggleGroup
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      className={cn(
        "flex w-fit *:pointer-coarse:after:min-w-auto",
        variant === "default" ? "gap-0.5" : "[--clip-end:-1rem] [--clip-start:-1rem]",
        className,
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroup>
  );
}

export namespace ToggleGroupItem {
  export interface Variant extends Toggle.Variant {}
  export interface Props extends Toggle.Props, Partial<Variant> {}
}
export function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  ...props
}: ToggleGroupItem.Props) {
  const context = React.useContext(ToggleGroupContext);

  const resolvedVariant = context.variant || variant;
  const resolvedSize = context.size || size;

  return (
    <Toggle
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      className={cn(
        resolvedVariant === "outline" &&
          "not-first:before:-start-0.5 not-last:before:-end-0.5 not-first:rounded-s-none not-last:rounded-e-none border-x-0 not-first:before:rounded-s-none not-last:before:rounded-e-none first:border-s last:border-e focus-visible:z-10 before:[clip-path:inset(-1rem_var(--clip-end)_-1rem_var(--clip-start))] not-first:before:[--clip-start:2px] not-last:before:[--clip-end:2px] not-last:has-[+[data-slot=separator]]:before:[--clip-end:1.5px] [[data-slot=separator]+&]:before:[--clip-start:1.5px]",
        className,
      )}
      variant={resolvedVariant}
      size={resolvedSize}
      {...props}
    >
      {children}
    </Toggle>
  );
}

export namespace ToggleGroupSeparator {
  export interface Props extends Separator.Props {}
}
export function ToggleGroupSeparator({
  className,
  ...props
}: ToggleGroupSeparator.Props) {
  return <Separator orientation="vertical" className={className} {...props} />;
}
