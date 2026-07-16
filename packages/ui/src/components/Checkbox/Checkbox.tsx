import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import styles from "./Checkbox.module.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, ...rest }, ref) => {
    return (
      <label className={[styles.wrapper, className].filter(Boolean).join(" ")}>
        <input ref={ref} type="checkbox" className={styles.input} {...rest} />
        <span className={styles.box} aria-hidden="true">
          <svg className={styles.check} viewBox="0 0 16 16" fill="none">
            <path
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        {label}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
