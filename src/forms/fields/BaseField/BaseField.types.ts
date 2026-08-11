import type { CSSProperties, ReactNode } from "react";

export type FieldSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl";

export type LabelPosition =
  | "top"
  | "left"
  | "right";

export type RequiredIndicator =
  | "asterisk"
  | "text"
  | "none";

export interface BaseFieldProps {
  name: string;

  label?: ReactNode;

  placeholder?: string;

  note?: ReactNode;

  helperText?: ReactNode;

  infoMessage?: ReactNode;

  successMessage?: ReactNode;

  warningMessage?: ReactNode;

  error?: ReactNode;

  showError?: boolean;

  required?: boolean;

  requiredIndicator?: RequiredIndicator;

  disabled?: boolean;

  readOnly?: boolean;

  loading?: boolean;

  size?: FieldSize;

  fullWidth?: boolean;

  radius?: FieldSize;

  labelPosition?: LabelPosition;

  startContent?: ReactNode;

  endContent?: ReactNode;

  children: ReactNode;

  className?: string;

  style?: CSSProperties;
}