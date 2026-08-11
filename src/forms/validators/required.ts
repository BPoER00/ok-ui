import { defaultMessages } from "../messages";
import type { ValidationContext, ValidationResult } from "../types";

export function required({
  value,
  field,
}: ValidationContext): ValidationResult {
  if (!field.validation?.required) {
    return null;
  }

  const fieldName = String(field.label ?? field.name);

  const message =
    typeof field.validation.required === "string"
      ? field.validation.required
      : defaultMessages.required(fieldName);

  if (value === null || value === undefined) {
    return message;
  }

  if (typeof value === "string" && value.trim().length === 0) {
    return message;
  }

  if (Array.isArray(value) && value.length === 0) {
    return message;
  }

  return null;
}