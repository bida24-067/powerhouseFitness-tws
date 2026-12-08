import Link from "next/link";
import type { ReactNode } from "react";


export type CardProps = {
  title?: string;
  description?: string;
  number?: string;
  arrow?: boolean;
  hoverable?: boolean;
  href?: string;
  children?: ReactNode;
  className?: string;
};


const baseClasses =
  "relative flex flex-col gap-3 border border-border bg-surface p-6 " +
  "transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const hoverClasses = "hover:border-accent";


export function Card({
  title,
  description,
  number,
  arrow,
  hoverable,
  href,
  children,
  className,
}: CardProps) {
  const interactive = hoverable ?? href !== undefined;

  const classes = [baseClasses, interactive ? hoverClasses : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {arrow && (
        <span
          aria-hidden="true"
          className="absolute right-6 top-6 text-h3 font-bold text-accent"
        >
          ↗
        </span>
      )}
      {number && (
        <span className="text-numeral font-extrabold text-accent">
          {number}
        </span>
      )}
      {title && (
        <h3 className="text-h3 font-bold uppercase text-text">{title}</h3>
      )}
      {description && (
        <p className="text-body text-muted">{description}</p>
      )}
      {children}
    </>
  );

  if (href !== undefined) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return <div className={classes}>{content}</div>;
}