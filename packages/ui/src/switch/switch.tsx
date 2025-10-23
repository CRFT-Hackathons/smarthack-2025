import { Switch as SwitchPrimitive } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace Switch {
  export interface Props extends SwitchPrimitive.Root.Props {}
}
export function Switch({ className, ...props }: Switch.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "group/switch inline-flex h-[1.125rem] w-7.5 shrink-0 items-center rounded-full border py-px shadow-xs outline-none transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-64 data-checked:border-accent-7 data-checked:bg-accent-9 data-unchecked:bg-primary",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-full bg-accent-contrast shadow-sm transition-[translate,width] group-active/switch:w-4.5 data-checked:translate-x-3 data-unchecked:translate-x-0 data-checked:group-active/switch:translate-x-2.5",
        )}
      />
    </SwitchPrimitive.Root>
  );
}
