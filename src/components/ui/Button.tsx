import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";


export type ButtonVariant = "primary" | "outline" | "link";

type CommonProps = {
  variant?: ButtonVariant;
  children: ReactNode;
  arrow?: boolean;
  fullWidth?: boolean;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps | "href"> & {
    href: string;
    disabled?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;


const baseClasses =
  "inline-flex items-center justify-center gap-2 border text-small font-bold uppercase tracking-wide " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent border-accent px-6 py-3",
  outline: "bg-transparent text-text border-border px-6 py-3",
  link: "bg-transparent text-text border-transparent px-0 py-1",
};

const hoverClasses: Record<ButtonVariant, string> = {
  primary: "hover:brightness-110",
  outline: "hover:border-accent",
  link: "hover:text-accent",
};

function buildClasses(
  variant: ButtonVariant,
  fullWidth: boolean | undefined,
  disabled: boolean | undefined,
  className: string | undefined
) {
  return [
    baseClasses,
    variantClasses[variant],
    disabled ? "opacity-50 cursor-not-allowed" : hoverClasses[variant],
    fullWidth ? "w-full" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}


export function Button(props: ButtonProps) {
  // Link version (Part C, items 1 and 2)
  if (props.href !== undefined) {
    const {
      variant = "primary",
      arrow,
      fullWidth,
      className,
      children,
      href,
      disabled,
      ...rest
    } = props;

    const showArrow = arrow ?? variant === "link";
    const classes = buildClasses(variant, fullWidth, disabled, className);

    return (
      <Link
        href={href}
        className={`${classes}${disabled ? " pointer-events-none" : ""}`}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        {...rest}
      >
        {children}
        {showArrow && <span aria-hidden="true">↗</span>}
      </Link>
    );
  }

  const {
    variant = "primary",
    arrow,
    fullWidth,
    className,
    children,
    disabled,
    type = "button",
    ...rest
  } = props;

  const showArrow = arrow ?? variant === "link";

  return (
    <button
      type={type}
      disabled={disabled}
      className={buildClasses(variant, fullWidth, disabled, className)}
      {...rest}
    >
      {children}
      {showArrow && <span aria-hidden="true">↗</span>}
    </button>
  );
}