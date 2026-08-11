import type { ValidationContext, ValidationResult } from "../types";

export function email({
  value,
  field,
}: ValidationContext): ValidationResult {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  // Solo validamos strings
  if (typeof value !== "string") {
    return "Invalid email format";
  }

  const emailValue = value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isValid = emailRegex.test(emailValue);

  if (isValid) return null;

  const message =
    typeof field.validation?.pattern === "object" &&
    (field.validation as any)?.email?.message
      ? (field.validation as any).email.message
      : `${field.label ?? field.name} must be a valid email`;

  return message;
}