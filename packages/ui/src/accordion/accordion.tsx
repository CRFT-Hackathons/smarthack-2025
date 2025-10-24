import { Accordion } from "@base-ui-components/react";
import ChevronDown from "~icons/iconoir/nav-arrow-down";

import { cn } from "../cn";

export namespace AccordionRoot {
  export interface Props extends Accordion.Root.Props {}
}
export function AccordionRoot(props: AccordionRoot.Props) {
  return <Accordion.Root data-slot="accordion" {...props} />;
}

export namespace AccordionItem {
  export interface Props extends Accordion.Item.Props {}
}
export function AccordionItem({ className, ...props }: AccordionItem.Props) {
  return (
    <Accordion.Item
      data-slot="accordion-item"
      className={cn("border-b last:border-b-0", className)}
      {...props}
    />
  );
}

export namespace AccordionTrigger {
  export interface Props extends Accordion.Trigger.Props {}
}
export function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionTrigger.Props) {
  return (
    <Accordion.Header className="flex">
      <Accordion.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-md py-4 text-left font-medium text-sm outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-64 [&[data-panel-open]>svg]:rotate-180",
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDown className="pointer-events-none size-4 shrink-0 translate-y-0.5 opacity-72 transition-transform duration-200 ease-in-out" />
      </Accordion.Trigger>
    </Accordion.Header>
  );
}

export namespace AccordionPanel {
  export interface Props extends Accordion.Panel.Props {}
}
export function AccordionPanel({ className, children, ...props }: AccordionPanel.Props) {
  return (
    <Accordion.Panel
      data-slot="accordion-panel"
      className="h-(--accordion-panel-height) overflow-hidden text-muted-foreground text-sm transition-[height] duration-200 ease-in-out data-ending-style:h-0 data-starting-style:h-0"
      {...props}
    >
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </Accordion.Panel>
  );
}
