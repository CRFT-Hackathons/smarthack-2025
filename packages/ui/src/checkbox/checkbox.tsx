import { Checkbox, CheckboxGroup } from "@base-ui-components/react";

import Check from "~icons/iconoir/check";
import Minus from "~icons/iconoir/minus";

import { cn } from "../cn";

export namespace CheckboxRoot {
  export interface Props extends CheckboxGroup.Props {}
}
export function CheckboxRoot({ className, ...props }: CheckboxGroup.Props) {
  return (
    <CheckboxGroup
      className={cn("flex flex-col items-start gap-3", className)}
      {...props}
    />
  );
}

export namespace CheckboxItem {
  export interface Props extends Checkbox.Root.Props {}
}
export function CheckboxItem({ className, ...props }: CheckboxItem.Props) {
  return (
    <Checkbox.Root
      data-slot="checkbox"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center rounded-[0.25rem] border bg-primary bg-clip-padding shadow-xs outline-none ring-ring transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(0.25rem-1px)] focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-64 aria-invalid:border-danger-9 focus-visible:aria-invalid:ring-danger-a3 [&:is(:disabled,[data-checked],[aria-invalid])]:shadow-none",
        className,
      )}
      {...props}
    >
      <Checkbox.Indicator
        data-slot="checkbox-indicator"
        className="-inset-px absolute flex items-center justify-center rounded-[0.25rem] border text-primary-foreground data-unchecked:hidden data-checked:border-accent-7 data-checked:bg-accent-9 data-checked:text-accent-contrast data-indeterminate:text-foreground"
        render={(props, state) => (
          <span {...props}>{state.indeterminate ? <Minus /> : <Check />}</span>
        )}
      />
    </Checkbox.Root>
  );
}
