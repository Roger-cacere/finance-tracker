import { useId, useState } from "react";
import type { InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

interface FormFieldProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function FormField({
  label,
  error,
  type = "text",
  ...props
}: FormFieldProps) {
  const inputId = useId();
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="form-field">
      <label htmlFor={inputId}>{label}</label>

      <div className="form-input-wrapper">
        <input
          {...props}
          id={inputId}
          type={
            isPassword && showPassword ? "text" : type
          }
          className={`form-input ${
            error ? "form-input--error" : ""
          } ${isPassword ? "form-input--password" : ""}`}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${inputId}-error` : undefined
          }
        />

        {isPassword && (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={
              showPassword
                ? "Ocultar contraseña"
                : "Mostrar contraseña"
            }
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}
      </div>

      {error && (
        <span
          id={`${inputId}-error`}
          className="form-error"
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
}