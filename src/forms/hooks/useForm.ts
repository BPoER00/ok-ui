import { useMemo, useState } from "react";
import type { FormEvent } from "react";

import type { FormField } from "../types";

import { validateForm, validateField } from "../validators";

export type FormValues = Record<string, unknown>;
export type FormErrors = Record<string, string>;
export type TouchedFields = Record<string, boolean>;

export interface UseFormOptions {
  fields: FormField[];

  initialValues?: FormValues;

  validateOnChange?: boolean;
  validateOnBlur?: boolean;

  onSubmit?: (values: FormValues) => void | Promise<void>;
}

export function useForm({
  fields,
  initialValues = {},
  validateOnChange = false,
  validateOnBlur = true,
  onSubmit,
}: UseFormOptions) {
  const [values, setValuesState] =
    useState<FormValues>(initialValues);

  const [errors, setErrorsState] =
    useState<FormErrors>({});

  const [touched, setTouchedState] =
    useState<TouchedFields>({});

  const fieldMap = useMemo(() => {
    return new Map(
      fields.map((field) => [field.name, field])
    );
  }, [fields]);

  const getValue = (name: string) => {
    return values[name];
  };

  const getValues = () => {
    return values;
  };

  const setValues = (newValues: FormValues) => {
    setValuesState(newValues);
  };

  const setValue = (
    name: string,
    value: unknown
  ) => {
    setValuesState((previousValues) => {
      const updatedValues = {
        ...previousValues,
        [name]: value,
      };

      if (validateOnChange) {
        const field = fieldMap.get(name);

        if (field) {
          const error = validateField({
            value,
            values: updatedValues,
            field,
          });

          setErrorsState((previousErrors) => ({
            ...previousErrors,
            [name]: error ?? "",
          }));
        }
      }

      return updatedValues;
    });
  };

  const handleChange = (
    name: string,
    value: unknown
  ) => {
    setValue(name, value);
  };

  const handleBlur = (name: string) => {
    setTouchedState((previousTouched) => ({
      ...previousTouched,
      [name]: true,
    }));

    if (!validateOnBlur) return;

    const field = fieldMap.get(name);

    if (!field) return;

    const error = validateField({
      value: values[name],
      values,
      field,
    });

    setErrorsState((previousErrors) => ({
      ...previousErrors,
      [name]: error ?? "",
    }));
  };

  const validateSingleField = (
    name: string
  ) => {
    const field = fieldMap.get(name);

    if (!field) return null;

    const error = validateField({
      value: values[name],
      values,
      field,
    });

    setErrorsState((previousErrors) => ({
      ...previousErrors,
      [name]: error ?? "",
    }));

    return error;
  };

  const validate = () => {
    const formErrors = validateForm(
      fields,
      values
    );

    setErrorsState(formErrors);

    return formErrors;
  };

  /**
   * Submit
   */
  const handleSubmit = async (
    event?: FormEvent
  ) => {
    event?.preventDefault();

    const formErrors = validate();

    const hasErrors = Object.values(
      formErrors
    ).some(Boolean);

    if (hasErrors) {
      return;
    }

    await onSubmit?.(values);
  };

  /**
   * Reset
   */
  const reset = () => {
    setValuesState(initialValues);

    setErrorsState({});

    setTouchedState({});
  };

  return {
    /**
     * State
     */
    values,
    errors,
    touched,

    /**
     * Helpers
     */
    getValue,
    getValues,

    /**
     * Actions
     */
    setValue,
    setValues,

    handleChange,
    handleBlur,

    handleSubmit,
    reset,

    /**
     * Validation
     */
    validate,
    validateField: validateSingleField,
  };
}