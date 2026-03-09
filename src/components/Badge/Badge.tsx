import React from "react";
import "./Badge.css";

export type BadgeVariant = "success" | "warning" | "info" | "neutral";

export type BadgeProps = {
  /** Semantic color variant */
  variant?: BadgeVariant;
  /** Badge text */
  label: string;
  /** Accessible label override */
  "aria-label"?: string;
};

export const Badge: React.FC<BadgeProps> = ({
  variant = "success",
  label,
  "aria-label": ariaLabel,
}) => {
  return (
    <span
      className={`badge badge--${variant}`}
      aria-label={ariaLabel}
    >
      {label}
    </span>
  );
};
