import type { FormField } from "./field";

export interface FormValues {

  [key: string]: unknown;

}

export interface FormErrors {

  [key: string]: string | null;

}

export interface FormState {

  values: FormValues;

  errors: FormErrors;

  touched: Record<string, boolean>;

  dirty: Record<string, boolean>;

}

export interface FormProps {

  fields: FormField[];

  initialValues?: FormValues;

  onSubmit: (values: FormValues) => void | Promise<void>;

}