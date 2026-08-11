import type { ValidationContext, ValidationResult } from "../types";

export function maxLength({
  value,
  field,
}: ValidationContext): ValidationResult {
  const rule = field.validation?.maxLength;

  if (!rule) return null;

  if (value === null || value === undefined) return null;

  const max = rule.value;

  if (typeof value === "string") {
    if (value.length > max) {
      return rule.message ?? `Maximum length is ${max}`;
    }
  }

  if (Array.isArray(value)) {
    if (value.length > max) {
      return rule.message ?? `Maximum items is ${max}`;
    }
  }

  return null;
}