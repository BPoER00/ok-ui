import type { ValidationContext, ValidationResult } from "../types";

export function minLength({
  value,
  field,
}: ValidationContext): ValidationResult {
  const rule = field.validation?.minLength;

  if (!rule) return null;

  if (value === null || value === undefined) return null;

  const min = rule.value;

  if (typeof value === "string") {
    if (value.length < min) {
      return rule.message ?? `Minimum length is ${min}`;
    }
  }

  if (Array.isArray(value)) {
    if (value.length < min) {
      return rule.message ?? `Minimum items is ${min}`;
    }
  }

  return null;
}