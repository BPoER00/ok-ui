import type { ValidationContext, ValidationResult } from "../types";

import { required } from "./required";
import { email } from "./email";
import { min } from "./min";
import { max } from "./max";
import { minLength } from "./minLength";
import { maxLength } from "./maxLength";
import { pattern } from "./pattern";
import { file } from "./file";
import { custom } from "./custom";

const validators = [
  required,
  email,
  min,
  max,
  minLength,
  maxLength,
  pattern,
  file,
  custom,
];

export function validateField(context: ValidationContext): ValidationResult {
  for (const validator of validators) {
    const result = validator(context);

    if (result) {
      return result;
    }
  }

  return null;
}