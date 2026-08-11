import clsx from "clsx";

import styles from "./BaseField.module.css";

import type { BaseFieldProps } from "./BaseField.types";

export function BaseField({
  label,
  note,

  helperText,
  infoMessage,
  successMessage,
  warningMessage,
  error,

  required = false,
  requiredIndicator = "asterisk",

  labelPosition = "top",

  startContent,
  endContent,

  fullWidth = true,

  size = "md",
  radius = "md",

  showError = true,

  children,

  className,
  style,
}: BaseFieldProps) {
  const renderRequiredIndicator = () => {
    if (!required) return null;

    switch (requiredIndicator) {
      case "none":
        return null;

      case "text":
        return (
          <span className={styles.required}>
            (required)
          </span>
        );

      default:
        return (
          <span className={styles.required}>
            *
          </span>
        );
    }
  };

  const renderMessage = () => {
    if (showError && error) {
      return (
        <div className={clsx(styles.message, styles.error)}>
          {error}
        </div>
      );
    }

    if (warningMessage) {
      return (
        <div className={clsx(styles.message, styles.warning)}>
          {warningMessage}
        </div>
      );
    }

    if (successMessage) {
      return (
        <div className={clsx(styles.message, styles.success)}>
          {successMessage}
        </div>
      );
    }

    if (infoMessage) {
      return (
        <div className={clsx(styles.message, styles.info)}>
          {infoMessage}
        </div>
      );
    }

    if (helperText) {
      return (
        <div className={clsx(styles.message, styles.helper)}>
          {helperText}
        </div>
      );
    }

    return null;
  };

  return (
    <div
      className={clsx(
        styles.container,
        styles[`label-${labelPosition}`],
        styles[`size-${size}`],
        styles[`radius-${radius}`],
        {
          [styles.fullWidth]: fullWidth,
        },
        className
      )}
      style={style}
    >
      {label && (
        <label className={styles.label}>
          <span>{label}</span>

          {renderRequiredIndicator()}
        </label>
      )}

      {note && (
        <div className={styles.note}>
          {note}
        </div>
      )}

      <div className={styles.control}>
        {startContent && (
          <div className={styles.startContent}>
            {startContent}
          </div>
        )}

        <div className={styles.input}>
          {children}
        </div>

        {endContent && (
          <div className={styles.endContent}>
            {endContent}
          </div>
        )}
      </div>

      {renderMessage()}
    </div>
  );
}