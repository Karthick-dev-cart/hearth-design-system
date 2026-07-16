import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import fieldStyles from "../Input/Input.module.css";
import styles from "./Textarea.module.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, error, id, className, ...rest }, ref) => {
    const autoId = useId();
    const textareaId = id ?? autoId;
    const hintId = hint ? `${textareaId}-hint` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;

    return (
      <div className={fieldStyles.field}>
        {label && (
          <label className={fieldStyles.label} htmlFor={textareaId}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={[styles.textarea, error && fieldStyles.invalid, className].filter(Boolean).join(" ")}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
          {...rest}
        />
        {error ? (
          <span id={errorId} className={fieldStyles.errorText}>
            {error}
          </span>
        ) : hint ? (
          <span id={hintId} className={fieldStyles.hint}>
            {hint}
          </span>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
