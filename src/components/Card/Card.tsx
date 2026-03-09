import React from "react";
import "./Card.css";

export type CardProps = {
  title?: string;
  /** Optional metadata line below the title */
  subtitle?: string;
  /** Actions rendered in the card header (e.g. a button) */
  headerAction?: React.ReactNode;
  children: React.ReactNode;
  /** Removes padding for image-flush layouts */
  noPadding?: boolean;
};

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  headerAction,
  children,
  noPadding = false,
}) => {
  return (
    <article className={["card", noPadding ? "card--no-padding" : ""].filter(Boolean).join(" ")}>
      {(title || headerAction) && (
        <div className="card__header">
          <div>
            {title && <h3 className="card__title">{title}</h3>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {headerAction && <div className="card__action">{headerAction}</div>}
        </div>
      )}
      <div className="card__body">{children}</div>
    </article>
  );
};
