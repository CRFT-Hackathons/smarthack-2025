import { cn } from "../cn";

export namespace Kbd {
  export interface Props extends React.ComponentProps<"kbd"> {}
}
export function Kbd({ className, ...props }: Kbd.Props) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 select-none items-center justify-center gap-1 rounded bg-muted px-1 font-medium font-sans text-muted-foreground text-xs [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

export namespace KbdGroup {
  export interface Props extends React.ComponentProps<"kbd"> {}
}
export function KbdGroup({ className, ...props }: KbdGroup.Props) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}
