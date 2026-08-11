import type { ValidationContext, ValidationResult } from "../types";

type FileLike = {
  size?: number;
  type?: string;
  name?: string;
};

export function file({
  value,
  field,
}: ValidationContext): ValidationResult {
  const rules = field.validation?.file;

  if (!rules) return null;

  const files: FileLike[] = Array.isArray(value)
    ? value
    : value
    ? [value as FileLike]
    : [];

  if (field.validation?.required) {
    if (files.length === 0) {
      return typeof field.validation.required === "string"
        ? field.validation.required
        : `${field.label ?? field.name} is required`;
    }
  }

  if (rules.minFiles !== undefined) {
    if (files.length < rules.minFiles) {
      return `You must upload at least ${rules.minFiles} file(s)`;
    }
  }

  if (rules.maxFiles !== undefined) {
    if (files.length > rules.maxFiles) {
      return `You can upload a maximum of ${rules.maxFiles} file(s)`;
    }
  }

  for (const file of files) {
    if (rules.minSize !== undefined && file.size) {
      if (file.size < rules.minSize) {
        return `File is too small`;
      }
    }

    if (rules.maxSize !== undefined && file.size) {
      if (file.size > rules.maxSize) {
        return `File is too large`;
      }
    }

    if (rules.accept && rules.accept.length > 0) {
      const isValidType = rules.accept.some((type) => {
        return (
          file.type === type ||
          file.name?.endsWith(type.replace("/*", "")) ||
          file.name?.endsWith(type)
        );
      });

      if (!isValidType) {
        return `Invalid file type`;
      }
    }
  }

  return null;
}