import { mergeProps, useRender } from "@base-ui-components/react";
import type React from "react";

import Ellipsis from "~icons/iconoir/more-horiz";
import ChevronLeft from "~icons/iconoir/nav-arrow-left";
import ChevronRight from "~icons/iconoir/nav-arrow-right";

import { type Button, buttonVariants } from "../button/button";
import { cn } from "../cn";

export namespace PaginationRoot {
  export interface Props extends React.ComponentProps<"nav"> {}
}
export function PaginationRoot({ className, ...props }: PaginationRoot.Props) {
  return (
    <nav
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

export namespace PaginationContent {
  export interface Props extends React.ComponentProps<"ul"> {}
}
export function PaginationContent({ className, ...props }: PaginationContent.Props) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    />
  );
}

export namespace PaginationItem {
  export interface Props extends React.ComponentProps<"li"> {}
}
export function PaginationItem(props: PaginationItem.Props) {
  return <li data-slot="pagination-item" {...props} />;
}

export namespace PaginationLink {
  export interface Variant {
    size: Button.Variant["size"];
    state: "default" | "active";
  }
  export interface Props extends useRender.ComponentProps<"a">, Partial<Variant> {}
}
export function PaginationLink({
  className,
  state = "default",
  size = "icon",
  render,
  ...props
}: PaginationLink.Props) {
  const defaultProps = {
    "aria-current": state === "active" ? ("page" as const) : undefined,
    "data-slot": "pagination-link",
    "data-active": state === "active",
    className: render
      ? className
      : cn(
          buttonVariants({
            variant: state === "active" ? "outline" : "ghost",
            size,
          }),
          className,
        ),
  };

  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(defaultProps, props),
  });
}

export namespace PaginationPrevious {
  export interface Props extends PaginationLink.Props {}
}
export function PaginationPrevious({ className, ...props }: PaginationPrevious.Props) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("max-sm:aspect-square max-sm:p-0", className)}
      {...props}
    >
      <ChevronLeft className="sm:-ms-1" />
      <span className="max-sm:hidden">Previous</span>
    </PaginationLink>
  );
}

export namespace PaginationNext {
  export interface Props extends PaginationLink.Props {}
}
export function PaginationNext({ className, ...props }: PaginationNext.Props) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("max-sm:aspect-square max-sm:p-0", className)}
      {...props}
    >
      <span className="max-sm:hidden">Next</span>
      <ChevronRight className="sm:-me-1" />
    </PaginationLink>
  );
}

export namespace PaginationEllipsis {
  export interface Props extends React.ComponentProps<"span"> {}
}
export function PaginationEllipsis({ className, ...props }: PaginationEllipsis.Props) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex min-w-7 justify-center", className)}
      {...props}
    >
      <Ellipsis className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
