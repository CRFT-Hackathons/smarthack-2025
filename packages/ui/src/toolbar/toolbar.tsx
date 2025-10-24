import { Toolbar } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace ToolbarRoot {
  export interface Props extends Toolbar.Root.Props {}
}
export function ToolbarRoot({ className, ...props }: ToolbarRoot.Props) {
  return (
    <Toolbar.Root
      data-slot="toolbar"
      className={cn(
        "relative flex gap-2 rounded-xl border bg-card bg-clip-padding p-1 text-card-foreground",
        className,
      )}
      {...props}
    />
  );
}

export namespace ToolbarButton {
  export interface Props extends Toolbar.Button.Props {}
}
export function ToolbarButton({ className, ...props }: ToolbarButton.Props) {
  return (
    <Toolbar.Button data-slot="toolbar-button" className={cn(className)} {...props} />
  );
}

export namespace ToolbarLink {
  export interface Props extends Toolbar.Link.Props {}
}
export function ToolbarLink({ className, ...props }: ToolbarLink.Props) {
  return <Toolbar.Link data-slot="toolbar-link" className={cn(className)} {...props} />;
}

export namespace ToolbarInput {
  export interface Props extends Toolbar.Input.Props {}
}
export function ToolbarInput({ className, ...props }: ToolbarInput.Props) {
  return <Toolbar.Input data-slot="toolbar-input" className={cn(className)} {...props} />;
}

export namespace ToolbarGroup {
  export interface Props extends Toolbar.Group.Props {}
}
export function ToolbarGroup({ className, ...props }: ToolbarGroup.Props) {
  return (
    <Toolbar.Group
      data-slot="toolbar-group"
      className={cn("flex items-center gap-1", className)}
      {...props}
    />
  );
}

export namespace ToolbarSeparator {
  export interface Props extends Toolbar.Separator.Props {}
}
export function ToolbarSeparator({ className, ...props }: ToolbarSeparator.Props) {
  return (
    <Toolbar.Separator
      data-slot="toolbar-separator"
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:my-0.5 data-[orientation=vertical]:my-1.5 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:not-[[class^='h-']]:not-[[class*='_h-']]:self-stretch",
        className,
      )}
      {...props}
    />
  );
}
