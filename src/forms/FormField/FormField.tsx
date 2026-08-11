import type { JSX } from "react";

import { useFormContext } from "../Form/FormContext";

import type { FormFieldProps } from "./FormField.types";

import { TextField } from "../fields/TextField";
import { NumberField } from "../fields/NumberField";
import { EmailField } from "../fields/EmailField";
import { PasswordField } from "../fields/PasswordField";

export function FormField({
  field,
}: FormFieldProps): JSX.Element | null {
  const form = useFormContext();

  const value = form.getValue(field.name);

  const error = form.errors[field.name];

  const touched = form.touched[field.name];

  const commonProps = {
    field,

    value,

    error,

    touched,

    onChange: (value: unknown) =>
      form.handleChange(field.name, value),

    onBlur: () =>
      form.handleBlur(field.name),
  };

  switch (field.type) {
    case "text":
      return <TextField {...commonProps} />;

    case "number":
      return <NumberField {...commonProps} />;

    case "email":
      return <EmailField {...commonProps} />;

    case "password":
      return <PasswordField {...commonProps} />;

    default:
      console.warn(
        `OK UI: Unsupported field type "${field.type}".`
      );

      return null;
  }
}