import type React from "react";

import { cn } from "../cn";

export namespace Label {
  export interface Props extends React.ComponentProps<"label"> {}
}
export function Label({ className, ...props }: Label.Props) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: lgtm
    <label
      data-slot="label"
      className={cn("inline-flex items-center gap-2 font-medium text-sm/4", className)}
      {...props}
    />
  );
}
