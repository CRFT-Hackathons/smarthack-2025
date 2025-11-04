import { Input as InputPrimitive } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace Input {
  export interface Variant {
    size: "sm" | "default" | "lg" | number;
    unstyled: boolean;
  }
  export interface Props extends Omit<InputPrimitive.Props, "size">, Partial<Variant> {}
}
export function Input({
  className,
  size = "default",
  unstyled = false,
  ...props
}: Input.Props) {
  return (
    <span
      data-slot="input-control"
      className={cn(
        !unstyled &&
          "relative inline-flex w-full rounded-md border border-input bg-primary bg-clip-padding text-base/5 shadow-xs ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] has-focus-visible:has-aria-invalid:ring-danger-a3 has-aria-invalid:border-danger-9 has-focus-visible:border-ring has-disabled:opacity-64 has-focus-visible:ring-[3px] sm:text-sm [&:has(:disabled,:focus-visible,[aria-invalid])]:shadow-none",
        className,
      )}
    >
      <InputPrimitive
        data-slot="input"
        className={cn(
          "w-full min-w-0 rounded-[inherit] px-[calc(--spacing(3)-1px)] py-[calc(--spacing(1.5)-1px)] outline-none placeholder:text-muted-foreground/64",
          size === "sm" && "px-[calc(--spacing(2.5)-1px)] py-[calc(--spacing(1)-1px)]",
          size === "lg" && "py-[calc(--spacing(2)-1px)]",
          props.type === "search" &&
            "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
          props.type === "file" &&
            "text-muted-foreground file:me-3 file:bg-transparent file:font-medium file:text-foreground file:text-sm",
        )}
        size={typeof size === "number" ? size : undefined}
        {...props}
      />
    </span>
  );
}
