import type { FormEvent } from "react";

import FormContext from "./FormContext";
import type { FormProps } from "./Form.types";

import { useForm } from "../hooks/useForm";

export function Form({
  children,

  fields,

  initialValues,

  validateOnBlur,
  validateOnChange,

  onSubmit,

  className,
  style,
}: FormProps) {
  const form = useForm({
    fields,
    initialValues,
    validateOnBlur,
    validateOnChange,
    onSubmit: (values) => onSubmit?.(values),
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    form.handleSubmit(e);
  };

  return (
    <FormContext.Provider value={form}>
      <form
        className={className}
        style={style}
        onSubmit={handleSubmit}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
}