import React from "react";
import {
  Autocomplete,
  Checkbox,
  Combobox,
  Field,
  Input,
  Radio,
  Select,
  Switch,
  Text,
  Textarea,
} from "..";

import { useFieldContext } from "./context";

export namespace FieldLabel {
  export interface Props extends Field.Label.Props {
    required?: boolean;
  }
}
export function FieldLabel({ children, required = false, ...props }: FieldLabel.Props) {
  const field = useFieldContext();

  return (
    <Field.Label htmlFor={field.name} {...props}>
      {children}
      {required && (
        <Text size="sm" className="text-danger-9 leading-none">
          *
        </Text>
      )}
    </Field.Label>
  );
}

export namespace FieldRoot {
  export interface Props extends Field.Root.Props {
    showErrors?: boolean;
  }
}
export function FieldRoot({ children, showErrors = true, ...props }: FieldRoot.Props) {
  const field = useFieldContext();
  const invalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Field.Root invalid={invalid} {...props}>
      {children}
      {showErrors && <FieldError errors={field.state.meta.errors} />}
    </Field.Root>
  );
}

export namespace FieldError {
  export interface Props extends Field.Error.Props {}
}
export function FieldError(props: FieldError.Props) {
  const field = useFieldContext();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  // if (!isInvalid) {
  //   return null;
  // }

  return isInvalid && <Field.Error errors={field.state.meta.errors} {...props} />;
}

export namespace FieldInput {
  export interface Props extends Input.Props {}
}
export function FieldInput(props: FieldInput.Props) {
  const field = useFieldContext<string | number | readonly string[]>();

  return (
    <Input
      id={field.name}
      name={field.name}
      value={field.state.value}
      onBlur={field.handleBlur}
      onChange={(evt) => field.handleChange(evt.target.value)}
      {...props}
    />
  );
}

export namespace FieldTextarea {
  export interface Props extends Textarea.Props {}
}
export function FieldTextarea(props: FieldTextarea.Props) {
  const field = useFieldContext<string | number | readonly string[]>();
  const invalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Textarea
      id={field.name}
      name={field.name}
      value={field.state.value}
      onChange={(evt) => field.handleChange(evt.target.value)}
      onBlur={field.handleBlur}
      aria-invalid={invalid}
      {...props}
    />
  );
}

export namespace FieldSelect {
  export interface Props<Value, Multiple extends boolean | undefined = false>
    extends Select.Root.Props<Value, Multiple> {}
}
export function FieldSelect<Value, Multiple extends boolean | undefined = false>(
  props: FieldSelect.Props<Value, Multiple>,
) {
  const field = useFieldContext<Multiple extends true ? Value[] : Value>();
  return (
    <Select.Root
      id={field.name}
      name={field.name}
      value={field.state.value}
      onValueChange={field.handleChange}
      {...props}
    />
  );
}

export namespace FieldAutocomplete {
  export interface Props<T> extends Autocomplete.Root.Props<T> {}
}
export function FieldAutocomplete<T>(props: FieldAutocomplete.Props<T>) {
  const field = useFieldContext<string | number | readonly string[]>();

  return (
    // @ts-expect-error
    <Autocomplete.Root<T>
      id={field.name}
      name={field.name}
      value={field.state.value}
      onValueChange={field.handleChange}
      {...props}
    />
  );
}

export namespace FieldCombobox {
  export interface Props<
    ItemValue,
    SelectedValue = ItemValue,
    Multiple extends boolean | undefined = false,
  > extends Combobox.Root.Props<ItemValue, SelectedValue, Multiple> {}
}
export function FieldCombobox<
  ItemValue,
  SelectedValue = ItemValue,
  Multiple extends boolean | undefined = false,
>(props: FieldCombobox.Props<ItemValue, SelectedValue, Multiple>) {
  const field =
    useFieldContext<Multiple extends true ? SelectedValue[] : SelectedValue>();

  return (
    <Combobox.Root
      id={field.name}
      name={field.name}
      value={field.state.value}
      onValueChange={field.handleChange}
      {...props}
    />
  );
}

export namespace FieldCheckbox {
  export interface Props extends Checkbox.Item.Props {}
}
export function FieldCheckbox(props: FieldCheckbox.Props) {
  const field = useFieldContext<boolean>();

  return (
    <Checkbox.Item
      id={field.name}
      name={field.name}
      checked={field.state.value}
      onCheckedChange={field.handleChange}
      onBlur={field.handleBlur}
      {...props}
    />
  );
}

export namespace FieldCheckboxGroup {
  export interface Props extends Checkbox.Root.Props {}
}
export function FieldCheckboxGroup(props: FieldCheckboxGroup.Props) {
  const field = useFieldContext<string[]>();

  return (
    <Checkbox.Root
      id={field.name}
      value={field.state.value}
      onValueChange={field.handleChange}
      {...props}
    />
  );
}

export namespace FieldRadioGroup {
  export interface Props extends Radio.Root.Props {}
}
export function FieldRadioGroup(props: FieldRadioGroup.Props) {
  const field = useFieldContext();
  const invalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Radio.Root
      id={field.name}
      name={field.name}
      value={field.state.value}
      onValueChange={field.handleChange}
      onBlur={field.handleBlur}
      aria-invalid={invalid}
      {...props}
    />
  );
}

export namespace FieldSwitch {
  export interface Props extends Switch.Props {}
}
export function FieldSwitch(props: FieldSwitch.Props) {
  const field = useFieldContext<boolean>();
  const invalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Switch
      id={field.name}
      name={field.name}
      checked={field.state.value}
      onCheckedChange={field.handleChange}
      onBlur={field.handleBlur}
      aria-invalid={invalid}
      {...props}
    />
  );
}
