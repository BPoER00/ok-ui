import type { FormField } from "./field";

export interface ValidationContext {
  value: unknown;
  values: Record<string, unknown>;
  field: FormField;
}

export type ValidationResult = string | null;

export type ValidationRule = (
  context: ValidationContext
) => ValidationResult;

export interface ValidationMessage<T> {
  value: T;
  message?: string;
}

export interface FileValidation {
  accept?: string[];
  minFiles?: number;
  maxFiles?: number;
  minSize?: number;
  maxSize?: number;
}

export interface FieldValidation {
  required?: boolean | string;

  min?: ValidationMessage<number>;
  max?: ValidationMessage<number>;

  minLength?: ValidationMessage<number>;
  maxLength?: ValidationMessage<number>;

  pattern?: ValidationMessage<RegExp>;

  file?: FileValidation;

  custom?: ValidationRule | ValidationRule[];
}