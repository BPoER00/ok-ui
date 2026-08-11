import type { ReactNode } from "react";
import type { FieldValidation } from "./validation";

export type FieldType =
  | "text"
  | "number"
  | "email"
  | "password"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "switch"
  | "date"
  | "daterange"
  | "file"
  | "dropzone"
  | "phone"
  | "currency"
  | "otp";

export type FieldSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface FieldOption {
  label: string;
  value: string | number | boolean;
  disabled?: boolean;
}

export interface FieldUI {

  size?: FieldSize;

  icon?: ReactNode;

  prefix?: ReactNode;
  suffix?: ReactNode;

  className?: string;

  helperText?: string;
}

export interface BaseField {

  id: string;

  name: string;

  type: FieldType;

  label?: string;

  placeholder?: string;

  note?: string;

  defaultValue?: unknown;

  required?: boolean;

  disabled?: boolean;

  readOnly?: boolean;

  hidden?: boolean;

  validation?: FieldValidation;

  ui?: FieldUI;

  grid?: {

    span?: number;

    offset?: number;

  };

  conditions?: {

    and?: string[];

    or?: string[];

  };
}

export interface TextField extends BaseField {

  type:
    | "text"
    | "email"
    | "password"
    | "textarea"
    | "phone"
    | "currency"
    | "otp";

}

export interface NumberField extends BaseField {

  type: "number";

}

export interface SelectField extends BaseField {

  type: "select";

  options: FieldOption[];

}

export interface CheckboxField extends BaseField {

  type: "checkbox";

}

export interface RadioField extends BaseField {

  type: "radio";

  options: FieldOption[];

}

export interface SwitchField extends BaseField {

  type: "switch";

}

export interface DateField extends BaseField {

  type: "date";

}

export interface DateRangeField extends BaseField {

  type: "daterange";

}

export interface FileField extends BaseField {

  type: "file";

  accept?: string[];

  multiple?: boolean;

  maxFiles?: number;

  maxSize?: number;

}

export interface DropzoneField extends FileField {

  type: "dropzone";

}

export type FormField =
  | TextField
  | NumberField
  | SelectField
  | CheckboxField
  | RadioField
  | SwitchField
  | DateField
  | DateRangeField
  | FileField
  | DropzoneField;