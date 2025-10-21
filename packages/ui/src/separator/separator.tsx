import { Separator as SeparatorPrimitive } from "radix-ui";
import type React from "react";

import { cn } from "../cn";

export namespace Separator {
  export type Props = React.ComponentProps<typeof SeparatorPrimitive.Root>;
}
export function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: Separator.Props) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=vertical]:h-full data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px",
        className,
      )}
      {...props}
    />
  );
}
