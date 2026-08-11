export const defaultMessages = {
  required: (field: string) => `${field} is required.`,

  min: (field: string, value: number) =>
    `${field} must be at least ${value}.`,

  max: (field: string, value: number) =>
    `${field} must be at most ${value}.`,

  minLength: (field: string, value: number) =>
    `${field} must contain at least ${value} characters.`,

  maxLength: (field: string, value: number) =>
    `${field} must contain at most ${value} characters.`,

  email: () => "Please enter a valid email address.",

  pattern: (field: string) => `${field} has an invalid format.`,
};