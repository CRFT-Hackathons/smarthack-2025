import type React from "react";

import { cn } from "../cn";

export namespace Textarea {
  export type Props = React.ComponentProps<"textarea">;
}
export function Textarea({ className, ...props }: Textarea.Props) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "field-sizing-content flex min-h-16 w-full rounded-md border border-input bg-primary px-3 py-2 text-base shadow-xs outline-none transition-[color,box-shadow] transition-[color,box-shadow] placeholder:text-muted-foreground hover:bg-primary-hover focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:ring-destructive/40",
        className,
      )}
      {...props}
    />
  );
}
