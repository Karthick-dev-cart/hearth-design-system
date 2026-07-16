import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import styles from "./Switch.module.css";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, className, ...rest }, ref) => {
    return (
      <label className={[styles.wrapper, className].filter(Boolean).join(" ")}>
        <input ref={ref} type="checkbox" role="switch" className={styles.input} {...rest} />
        <span className={styles.track} aria-hidden="true">
          <span className={styles.thumb} />
        </span>
        {label}
      </label>
    );
  }
);

Switch.displayName = "Switch";
