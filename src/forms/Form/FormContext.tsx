import { createContext, useContext } from "react";

import { useForm } from "../hooks/useForm";

export type FormContextValue = ReturnType<typeof useForm>;

const FormContext = createContext<FormContextValue | null>(null);

export function useFormContext() {
  const context = useContext(FormContext);

  if (!context) {
    throw new Error(
      "useFormContext must be used inside <Form>"
    );
  }

  return context;
}

export default FormContext;