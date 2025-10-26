import { createFormHook } from "@tanstack/react-form";

import { fieldContext, formContext } from "./context";
import {
  FieldAutocomplete,
  FieldCheckbox,
  FieldCheckboxGroup,
  FieldCombobox,
  FieldError,
  FieldInput,
  FieldLabel,
  FieldRadioGroup,
  FieldRoot,
  FieldSelect,
  FieldSwitch,
  FieldTextarea,
} from "./fields";
import { Root, Submit } from "./form";

export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldComponents: {
    Label: FieldLabel,
    Root: FieldRoot,
    Error: FieldError,
    Input: FieldInput,
    Textarea: FieldTextarea,
    Select: FieldSelect,
    Autocomplete: FieldAutocomplete,
    Combobox: FieldCombobox,
    Checkbox: FieldCheckbox,
    CheckboxGroup: FieldCheckboxGroup,
    RadioGroup: FieldRadioGroup,
    Switch: FieldSwitch,
  },

  formComponents: {
    Submit,
    Root,
  },

  fieldContext,
  formContext,
});
