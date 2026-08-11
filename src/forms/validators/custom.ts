import type { ValidationContext, ValidationResult, ValidationRule } from "../types";

export function custom(
  context: ValidationContext
): ValidationResult {
  const rules = context.field.validation?.custom;

  if (!rules) return null;

  const execute = (rule: ValidationRule): ValidationResult => {
    try {
      return rule(context);
    } catch (error) {
      console.error("Custom validation error:", error);
      return "Validation error";
    }
  };

  if (Array.isArray(rules)) {
    for (const rule of rules) {
      const result = execute(rule);
      if (result) return result;
    }
    return null;
  }

  return execute(rules);
}