import type { ReactNode } from "react";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary:
    "bg-gradient-to-r from-accent to-accent-2 text-white shadow-[0_8px_30px_-8px_var(--glow)] hover:shadow-[0_14px_44px_-6px_var(--glow)]",
  secondary:
    "glass text-fg hover:border-accent/60 hover:shadow-[0_0_28px_-6px_var(--glow)]",
  ghost: "text-muted hover:text-fg",
} as const;

type Variant = keyof typeof variants;

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type LinkProps = CommonProps & {
  href: string;
  download?: boolean | string;
  external?: boolean;
  onClick?: never;
  type?: never;
  disabled?: never;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  download?: never;
  external?: never;
};

/** Shared CTA: gradient glow (primary), glass (secondary) or text (ghost) with a sheen on hover. */
export function Button(props: LinkProps | ButtonProps) {
  const { variant = "primary", className = "", children } = props;
  const classes = `${base} ${variants[variant]} ${className}`;
  const sheen = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );

  if (props.href !== undefined) {
    const { href, download, external } = props as LinkProps;
    return (
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {sheen}
        <span className="relative flex items-center gap-2">{children}</span>
      </a>
    );
  }

  const { type = "button", onClick, disabled } = props as ButtonProps;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {sheen}
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );
}
