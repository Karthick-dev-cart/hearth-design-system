import type { HTMLAttributes } from "react";
import styles from "./Avatar.module.css";

export type AvatarSize = "sm" | "md" | "lg";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  name: string;
  src?: string;
  size?: AvatarSize;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase();
}

export function Avatar({ name, src, size = "md", className, ...rest }: AvatarProps) {
  return (
    <span className={[styles.avatar, styles[size], className].filter(Boolean).join(" ")} {...rest}>
      {src ? <img className={styles.image} src={src} alt={name} /> : initials(name)}
    </span>
  );
}
