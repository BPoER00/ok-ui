import type { ValidationContext, ValidationResult } from "../types";

export function max({
  value,
  field,
}: ValidationContext): ValidationResult {
  const rule = field.validation?.max;

  if (!rule) return null;

  if (value === null || value === undefined || value === "") {
    return null;
  }

  const maxValue = rule.value;

  if (typeof value === "number") {
    if (value > maxValue) {
      return rule.message ?? `Maximum value is ${maxValue}`;
    }
  }

  if (typeof value === "string") {
    if (value.length > maxValue) {
      return rule.message ?? `Maximum length is ${maxValue}`;
    }
  }

  if (Array.isArray(value)) {
    if (value.length > maxValue) {
      return rule.message ?? `Maximum items is ${maxValue}`;
    }
  }

  return null;
}