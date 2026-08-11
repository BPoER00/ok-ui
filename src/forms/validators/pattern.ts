import type { ValidationContext, ValidationResult } from "../types";

export function pattern({
  value,
  field,
}: ValidationContext): ValidationResult {
  const rule = field.validation?.pattern;

  if (!rule) return null;

  if (value === null || value === undefined || value === "") {
    return null;
  }

  if (typeof value !== "string") {
    return rule.message ?? "Invalid format";
  }

  const regex = rule.value;

  const isValid = regex.test(value);

  if (isValid) return null;

  return (
    rule.message ??
    `${field.label ?? field.name} has an invalid format`
  );
}