import { Radio, RadioGroup } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace RadioRoot {
  export interface Props extends RadioGroup.Props {}
}
export function RadioRoot({ className, ...props }: RadioGroup.Props) {
  return (
    <RadioGroup
      data-slot="radio-group"
      className={cn("flex flex-col gap-3", className)}
      {...props}
    />
  );
}

export namespace RadioItem {
  export interface Props extends Radio.Root.Props {}
}
export function RadioItem({ className, ...props }: RadioItem.Props) {
  return (
    <Radio.Root
      data-slot="radio"
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-primary bg-clip-padding shadow-xs outline-none transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-64 aria-invalid:border-danger-9 focus-visible:aria-invalid:ring-danger-a3 data-checked:border-accent-7 [&:is(:disabled,[data-checked],[aria-invalid])]:shadow-none",
        className,
      )}
      {...props}
    >
      <Radio.Indicator
        data-slot="radio-indicator"
        className="-inset-px absolute flex size-4 items-center justify-center rounded-full border border-accent-7 before:size-1.5 before:rounded-full before:bg-accent-contrast data-unchecked:hidden data-checked:bg-accent-9"
      />
    </Radio.Root>
  );
}
