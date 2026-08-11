import type { CSSProperties } from "react";

import type { FormField as Field } from "../types";

export interface FormFieldProps {

  field: Field;

  className?: string;

  style?: CSSProperties;
}