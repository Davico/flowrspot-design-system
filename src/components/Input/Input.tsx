import React from "react";
import "./Input.css";

export type InputProps = {
  /** Input label displayed above the field */
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /** Error message displayed below the field */
  error?: string;
  /** Helper text displayed below the field */
  hint?: string;
  disabled?: boolean;
  /** Makes the field read-only */
  readOnly?: boolean;
  type?: "text" | "email" | "password" | "search" | "number";
  id?: string;
  name?: string;
  required?: boolean;
  "aria-label"?: string;
};

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  error,
  hint,
  disabled = false,
  readOnly = false,
  type = "text",
  id,
  name,
  required,
  "aria-label": ariaLabel,
}) => {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  const hintId = inputId ? `${inputId}-hint` : undefined;
  const errorId = inputId ? `${inputId}-error` : undefined;

  return (
    <div className={["input-wrapper", error ? "input-wrapper--error" : ""].filter(Boolean).join(" ")}>
      {label && (
        <label className="input__label" htmlFor={inputId}>
          {label}
          {required && <span className="input__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <input
        className="input"
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        aria-label={ariaLabel}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        aria-invalid={!!error}
      />
      {error && (
        <span id={errorId} className="input__error" role="alert">
          {error}
        </span>
      )}
      {hint && !error && (
        <span id={hintId} className="input__hint">
          {hint}
        </span>
      )}
    </div>
  );
};