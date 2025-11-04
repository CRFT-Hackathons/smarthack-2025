import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../cn";

export namespace EmptyRoot {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function EmptyRoot({ className, ...props }: EmptyRoot.Props) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-6 text-balance rounded-xl border-dashed p-6 text-center md:p-12",
        className,
      )}
      {...props}
    />
  );
}

export namespace EmptyHeader {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function EmptyHeader({ className, ...props }: EmptyHeader.Props) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm flex-col items-center text-center", className)}
      {...props}
    />
  );
}

const emptyMediaVariants = cva(
  "flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "relative flex size-9 shrink-0 items-center justify-center rounded-md border bg-card text-foreground shadow-black/5 shadow-sm before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/8%)] [&_svg:not([class*='size-'])]:size-4.5",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export namespace EmptyMedia {
  export interface Variant extends VariantProps<typeof emptyMediaVariants> {}
  export interface Props extends React.ComponentProps<"div">, Variant {}
}
export function EmptyMedia({
  className,
  variant = "default",
  ...props
}: EmptyMedia.Props) {
  return (
    <div
      data-slot="empty-media"
      data-variant={variant}
      className={cn("relative mb-6", className)}
      {...props}
    >
      {variant === "icon" && (
        <>
          <div
            className={cn(
              emptyMediaVariants({ variant, className }),
              "-translate-x-0.5 -rotate-10 pointer-events-none absolute bottom-px origin-bottom-left scale-84 shadow-none",
            )}
            aria-hidden="true"
          />
          <div
            className={cn(
              emptyMediaVariants({ variant, className }),
              "pointer-events-none absolute bottom-px origin-bottom-right translate-x-0.5 rotate-10 scale-84 shadow-none",
            )}
            aria-hidden="true"
          />
        </>
      )}
      <div className={cn(emptyMediaVariants({ variant, className }))} {...props} />
    </div>
  );
}

export namespace EmptyTitle {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function EmptyTitle({ className, ...props }: EmptyTitle.Props) {
  return (
    <div
      data-slot="empty-title"
      className={cn("font-heading text-xl leading-none", className)}
      {...props}
    />
  );
}

export namespace EmptyDescription {
  export interface Props extends React.ComponentProps<"p"> {}
}
export function EmptyDescription({ className, ...props }: EmptyDescription.Props) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-muted-foreground text-sm/relaxed [&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4 [[data-slot=empty-title]+&]:mt-1",
        className,
      )}
      {...props}
    />
  );
}

export namespace EmptyContent {
  export interface Props extends React.ComponentProps<"div"> {}
}
export function EmptyContent({ className, ...props }: EmptyContent.Props) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full min-w-0 max-w-sm flex-col items-center gap-4 text-balance text-sm",
        className,
      )}
      {...props}
    />
  );
}
