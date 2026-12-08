import type { ReactNode } from "react";

export type BadgeVariant =
  | "spots"
  | "full"
  | "confirmed"
  | "waitlisted"
  | "checkedIn"
  | "tag";

export type BadgeProps = {
  variant: BadgeVariant;
  children: ReactNode;
  className?: string;
};

const baseClasses =
  "inline-flex items-center border px-2 py-1 text-eyebrow font-bold uppercase";

const variantClasses: Record<BadgeVariant, string> = {
  spots: "text-accent border-transparent",
  full: "text-muted border-transparent",
  confirmed: "text-accent bg-surface border-border",
  waitlisted: "text-text border-text",
  checkedIn: "text-on-accent bg-accent border-accent",
  tag: "text-muted border-border",
};

export function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={`${baseClasses} ${variantClasses[variant]} ${className ?? ""}`.trim()}
    >
      {children}
    </span>
  );
}