import { Collapsible } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace CollapsibleRoot {
  export interface Props extends Collapsible.Root.Props {}
}
export function CollapsibleRoot(props: CollapsibleRoot.Props) {
  return <Collapsible.Root data-slot="collapsible" {...props} />;
}

export namespace CollapsibleTrigger {
  export interface Props extends Collapsible.Trigger.Props {}
}
export function CollapsibleTrigger({ className, ...props }: CollapsibleTrigger.Props) {
  return (
    <Collapsible.Trigger
      data-slot="collapsible-trigger"
      className={cn("cursor-pointer", className)}
      {...props}
    />
  );
}

export namespace CollapsiblePanel {
  export interface Props extends Collapsible.Panel.Props {}
}
export function CollapsiblePanel({ className, ...props }: CollapsiblePanel.Props) {
  return (
    <Collapsible.Panel
      data-slot="collapsible-panel"
      className={cn(
        "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0",
        className,
      )}
      {...props}
    />
  );
}
