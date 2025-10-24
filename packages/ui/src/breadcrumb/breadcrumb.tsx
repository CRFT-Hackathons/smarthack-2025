import { mergeProps, useRender } from "@base-ui-components/react";
import type React from "react";
import Ellipsis from "~icons/iconoir/more-horiz";
import ChevronRight from "~icons/iconoir/nav-arrow-right";

import { cn } from "../cn";

export namespace BreadcrumbRoot {
  export interface Props extends React.ComponentProps<"nav"> {}
}
export function BreadcrumbRoot({ ...props }: BreadcrumbRoot.Props) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

export namespace BreadcrumbList {
  export interface Props extends React.ComponentProps<"ol"> {}
}
export function BreadcrumbList({ className, ...props }: BreadcrumbList.Props) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex flex-wrap items-center gap-1.5 break-words text-muted-foreground text-sm sm:gap-2.5",
        className,
      )}
      {...props}
    />
  );
}

export namespace BreadcrumbItem {
  export interface Props extends React.ComponentProps<"li"> {}
}
export function BreadcrumbItem({ className, ...props }: BreadcrumbItem.Props) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    />
  );
}

export namespace BreadcrumbLink {
  export interface Props extends useRender.ComponentProps<"a"> {}
}
export function BreadcrumbLink({ className, render, ...props }: BreadcrumbLink.Props) {
  const defaultProps = {
    "data-slot": "breadcrumb-link",
    className: cn("transition-colors hover:text-foreground", className),
  };

  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(defaultProps, props),
  });
}

export namespace BreadcrumbPage {
  export interface Props extends React.ComponentProps<"span"> {}
}
export function BreadcrumbPage({ className, ...props }: BreadcrumbPage.Props) {
  return (
    // biome-ignore lint/a11y/useFocusableInteractive: lgtm
    // biome-ignore lint/a11y/useSemanticElements: lgtm
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      {...props}
    />
  );
}

export namespace BreadcrumbSeparator {
  export interface Props extends React.ComponentProps<"li"> {}
}
export function BreadcrumbSeparator({
  children,
  className,
  ...props
}: BreadcrumbSeparator.Props) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("opacity-72 [&>svg]:size-4", className)}
      {...props}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

export namespace BreadcrumbEllipsis {
  export interface Props extends React.ComponentProps<"span"> {}
}
export function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsis.Props) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <Ellipsis className="size-4" />
      <span className="sr-only">More</span>
    </span>
  );
}
