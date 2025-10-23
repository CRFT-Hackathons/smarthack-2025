import { Field } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace FieldRoot {
  export interface Props extends Field.Root.Props {}
}
export function FieldRoot({ className, ...props }: FieldRoot.Props) {
  return (
    <Field.Root
      data-slot="field"
      className={cn("flex flex-col items-start gap-2", className)}
      {...props}
    />
  );
}

export namespace FieldLabel {
  export interface Props extends Field.Label.Props {}
}
export function FieldLabel({ className, ...props }: FieldLabel.Props) {
  return (
    <Field.Label
      data-slot="field-label"
      className={cn("inline-flex items-center gap-2 text-sm/4", className)}
      {...props}
    />
  );
}

export namespace FieldControl {
  export interface Variant {
    size: "sm" | "default" | "lg" | number;
  }
  export interface Props extends Omit<Field.Control.Props, "size">, Partial<Variant> {}
}
export function FieldControl({
  className,
  size = "default",
  ...props
}: FieldControl.Props) {
  if (props.render) {
    return <Field.Control data-slot="field-control" {...props} />;
  }

  return (
    <span
      data-slot="field-control"
      className={cn(
        "relative inline-flex w-full rounded-md border border-input bg-surface-3 bg-clip-padding text-base/5 shadow-xs ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] has-aria-invalid:border-danger-9 has-focus-visible:border-ring has-disabled:opacity-64 has-aria-invalid:ring-danger-a3 has-focus-visible:ring-[3px] sm:text-sm [&:has(:disabled,:focus-visible,[aria-invalid])]:shadow-none",
        className,
      )}
    >
      <Field.Control
        data-slot="field-control"
        className={cn(
          "w-full min-w-0 rounded-[inherit] px-[calc(--spacing(3)-1px)] py-[calc(--spacing(1.5)-1px)] outline-none placeholder:text-muted-foreground/64",
          size === "sm" && "px-[calc(--spacing(2.5)-1px)] py-[calc(--spacing(1)-1px)]",
          size === "lg" && "py-[calc(--spacing(2)-1px)]",
          props.type === "search" &&
            "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
          props.type === "file" &&
            "text-muted-foreground file:me-3 file:bg-transparent file:font-medium file:text-foreground file:text-sm",
        )}
        {...props}
      />
    </span>
  );
}

export namespace FieldDescription {
  export interface Props extends Field.Description.Props {}
}
export function FieldDescription({ className, ...props }: FieldDescription.Props) {
  return (
    <Field.Description
      data-slot="field-description"
      className={cn("text-muted-foreground text-xs", className)}
      {...props}
    />
  );
}

export namespace FieldError {
  export interface Props extends Field.Error.Props {}
}
export function FieldError({ className, ...props }: Field.Error.Props) {
  return (
    <Field.Error
      data-slot="field-error"
      className={cn("text-destructive-foreground text-xs", className)}
      {...props}
    />
  );
}

export namespace FieldValidity {
  export interface Props extends Field.Validity.Props {}
}
export const FieldValidity = Field.Validity;
