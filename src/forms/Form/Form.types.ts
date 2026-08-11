import type { FormEvent, ReactNode } from "react";

import type { FormField } from "../types";

export interface FormProps {
  fields: FormField[];

  children?: ReactNode;

  initialValues?: Record<string, unknown>;

  validateOnChange?: boolean;
  validateOnBlur?: boolean;

  onSubmit?: (
    values: Record<string, unknown>,
    event?: FormEvent<HTMLFormElement>
  ) => void | Promise<void>;

  className?: string;

  style?: React.CSSProperties;
}