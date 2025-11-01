// import { Field } from "@base-ui-components/react";

// import { cn } from "../cn";

// export namespace FieldRoot {
//   export interface Props extends Field.Root.Props {}
// }
// export function FieldRoot({ className, ...props }: FieldRoot.Props) {
//   return (
//     <Field.Root
//       data-slot="field"
//       className={cn("flex flex-col items-start gap-2", className)}
//       {...props}
//     />
//   );
// }

// export namespace FieldLabel {
//   export interface Props extends Field.Label.Props {}
// }
// export function FieldLabel({ className, ...props }: FieldLabel.Props) {
//   return (
//     <Field.Label
//       data-slot="field-label"
//       className={cn("inline-flex items-center gap-2 text-sm/4", className)}
//       {...props}
//     />
//   );
// }

// export namespace FieldDescription {
//   export interface Props extends Field.Description.Props {}
// }
// export function FieldDescription({ className, ...props }: FieldDescription.Props) {
//   return (
//     <Field.Description
//       data-slot="field-description"
//       className={cn("text-muted-foreground text-xs", className)}
//       {...props}
//     />
//   );
// }

// export namespace FieldError {
//   export interface Props extends Field.Error.Props {}
// }
// export function FieldError({ className, ...props }: Field.Error.Props) {
//   return (
//     <Field.Error
//       data-slot="field-error"
//       className={cn("text-destructive-foreground text-xs", className)}
//       {...props}
//     />
//   );
// }

import { Field } from "@base-ui-components/react";
import { cva, type VariantProps } from "class-variance-authority";
import React from "react";
import { Label, Separator } from "..";
import { cn } from "../cn";

export namespace FieldFieldSet {
  export interface Props extends React.ComponentProps<"fieldset"> {}
}
export function FieldFieldSet({ className, ...props }: FieldFieldSet.Props) {
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex flex-col gap-6",
        "has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className,
      )}
      {...props}
    />
  );
}

export namespace FieldLegend {
  export interface Variant {
    variant: "legend" | "label";
  }
  export interface Props extends React.ComponentProps<"legend">, Partial<Variant> {}
}
export function FieldLegend({
  className,
  variant = "legend",
  ...props
}: FieldLegend.Props) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        "mb-3 font-medium",
        "data-[variant=legend]:text-base",
        "data-[variant=label]:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export namespace FieldGroup {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FieldGroup({ className, ...props }: FieldGroup.Props) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4",
        className,
      )}
      {...props}
    />
  );
}

const fieldVariants = cva(
  "group/field flex w-full gap-1 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: ["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],
        horizontal: [
          "flex-row items-center",
          "[&>[data-slot=field-label]]:flex-auto",
          "has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        ],
        responsive: [
          "@md/field-group:flex-row flex-col @md/field-group:items-center @md/field-group:[&>*]:w-auto [&>*]:w-full [&>.sr-only]:w-auto",
          "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
          "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        ],
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
);

export namespace FieldRoot {
  export interface Variant extends VariantProps<typeof fieldVariants> {}
  export interface Props extends Field.Root.Props, Partial<Variant> {}
}
export function FieldRoot({
  className,
  orientation = "vertical",
  ...props
}: FieldRoot.Props) {
  return (
    <Field.Root
      data-slot="field"
      data-orientation={orientation}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
    // // biome-ignore lint/a11y/useSemanticElements: lgtm
    // <div
    //   role="group"
    //   data-slot="field"
    //   data-orientation={orientation}
    //   className={cn(fieldVariants({ orientation }), className)}
    //   {...props}
    // />
  );
}

export namespace FieldContent {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FieldContent({ className, ...props }: FieldContent.Props) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        "group/field-content flex flex-1 flex-col gap-1.5 leading-snug",
        className,
      )}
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
      render={(props) => <Label {...props} />}
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-1 leading-snug group-data-[disabled=true]/field:opacity-50",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4",
        "has-[>[data-slot=field]]:has-data-checked:bg-accent-a3 has-[>[data-slot=field]]:has-data-checked:text-accent-12 has-data-checked:border-accent-8",
        className,
      )}
      {...props}
    />
  );
}

export namespace FieldCard {
  export interface Props extends Label.Props {}
}
export function FieldCard({ className, ...props }: FieldCard.Props) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
        "w-full flex-col rounded-md border [&>*]:data-[slot=field]:p-4",
        "has-data-checked:border-accent-8 has-data-checked:bg-accent-a3 has-data-checked:text-accent-12",
        className,
      )}
      {...props}
    />
  );
}

export namespace FieldTitle {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function FieldTitle({ className, ...props }: FieldTitle.Props) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        "flex w-fit items-center gap-2 font-medium text-sm leading-snug group-data-[disabled=true]/field:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export namespace FieldDescription {
  export interface Props extends Field.Description.Props {}
}
export function FieldDescription({ className, ...props }: FieldDescription.Props) {
  return (
    <Field.Description
      data-slot="field-description"
      className={cn(
        "font-normal text-muted-foreground text-sm leading-normal group-has-[[data-orientation=horizontal]]/field:text-balance",
        "nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5 last:mt-0",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className,
      )}
      {...props}
    />
  );
}

export namespace FieldSeparator {
  export interface Props extends React.ComponentProps<"div"> {
    children?: React.ReactNode;
  }
}
export function FieldSeparator({ children, className, ...props }: FieldSeparator.Props) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(
        "-my-2 group-data-[variant=outline]/field-group:-mb-2 relative h-5 text-sm",
        className,
      )}
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span
          className="relative mx-auto block w-fit bg-background px-2 text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  );
}

export namespace FieldError {
  export interface Props extends Field.Error.Props {
    errors?: Array<{ message?: string } | undefined>;
  }
}
export function FieldError({ className, children, errors, ...props }: FieldError.Props) {
  const content = React.useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ];

    if (uniqueErrors?.length === 1) {
      return uniqueErrors[0]?.message;
    }

    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {uniqueErrors.map(
          // biome-ignore lint/suspicious/noArrayIndexKey: lgtm
          (error, index) => error?.message && <li key={index}>{error.message}</li>,
        )}
      </ul>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("font-normal text-danger-11 text-sm", className)}
      {...props}
    >
      {content}
    </div>
  );
}
