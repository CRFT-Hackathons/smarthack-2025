import { Form as FormPrimitive } from "@base-ui-components/react";

import { cn } from "../cn";

export namespace Form {
  export interface Props extends FormPrimitive.Props {}
}
export function Form({ className, ...props }: Form.Props) {
  return (
    <FormPrimitive
      data-slot="form"
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    />
  );
}
