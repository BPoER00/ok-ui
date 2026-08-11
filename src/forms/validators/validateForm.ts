import type { FormField } from "../types";
import { validateField } from "./validateField";

export type FormErrors = Record<string, string>;

export function validateForm(
  fields: FormField[],
  values: Record<string, unknown>
): FormErrors {
  const errors: FormErrors = {};

  for (const field of fields) {
    const value = values[field.name];

    const error = validateField({
      value,
      values,
      field,
    });

    if (error) {
      errors[field.name] = error;
    }
  }

  return errors;
}