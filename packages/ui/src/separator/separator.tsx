import { Separator as SeparatorPrimitive } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace Separator {
  export interface Props extends SeparatorPrimitive.Props {}
}
export function Separator({
  className,
  orientation = "horizontal",
  ...props
}: Separator.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:not-[[class^='h-']]:not-[[class*='_h-']]:self-stretch",
        className,
      )}
      {...props}
    />
  );
}
