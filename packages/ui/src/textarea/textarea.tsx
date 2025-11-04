import type React from "react";

import { cn } from "../cn";

export namespace Textarea {
  export interface Variant {
    size: "sm" | "default" | "lg" | number;
    unstyled: boolean;
  }
  export interface Props extends React.ComponentProps<"textarea">, Partial<Variant> {}
}
export function Textarea({
  className,
  size = "default",
  unstyled = false,
  ...props
}: Textarea.Props) {
  return (
    <span
      data-slot="textarea-control"
      className={cn(
        !unstyled &&
          "relative inline-flex w-full rounded-md border border-input bg-primary bg-clip-padding text-base shadow-xs ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] has-focus-visible:has-aria-invalid:ring-danger-a3 has-aria-invalid:border-danger-9 has-focus-visible:border-ring has-disabled:opacity-64 has-focus-visible:ring-[3px] sm:text-sm [&:has(:disabled,:focus-visible,[aria-invalid])]:shadow-none",
        className,
      )}
    >
      <textarea
        data-slot="textarea"
        className={cn(
          "field-sizing-content min-h-17.5 w-full rounded-[inherit] px-[calc(--spacing(3)-1px)] py-[calc(--spacing(1.5)-1px)] outline-none max-sm:min-h-20.5",
          size === "sm" &&
            "min-h-16.5 px-[calc(--spacing(2.5)-1px)] py-[calc(--spacing(1)-1px)] max-sm:min-h-19.5",
          size === "lg" && "min-h-18.5 py-[calc(--spacing(2)-1px)] max-sm:min-h-21.5",
        )}
        {...props}
      />
    </span>
  );
}
