import type { ValidationContext, ValidationResult } from "../types";

export function min({
  value,
  field,
}: ValidationContext): ValidationResult {
  const rule = field.validation?.min;

  if (!rule) return null;

  if (value === null || value === undefined || value === "") {
    return null;
  }

  const minValue = rule.value;

  if (typeof value === "number") {
    if (value < minValue) {
      return rule.message ?? `Minimum value is ${minValue}`;
    }
  }

  if (typeof value === "string") {
    if (value.length < minValue) {
      return rule.message ?? `Minimum length is ${minValue}`;
    }
  }

  if (Array.isArray(value)) {
    if (value.length < minValue) {
      return rule.message ?? `Minimum items is ${minValue}`;
    }
  }

  return null;
}