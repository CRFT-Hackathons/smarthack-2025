import { Button, Form } from "..";

import { useFormContext } from "./context";

export function Submit({ disabled = false, ...props }: Button.Props) {
  const form = useFormContext();

  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button type="submit" disabled={isSubmitting || disabled} {...props} />
      )}
    </form.Subscribe>
  );
}

export function Root({ className, ...props }: React.ComponentProps<"form">) {
  const form = useFormContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    form.handleSubmit();
  };

  return <Form onSubmit={handleSubmit} noValidate {...props} />;
}
