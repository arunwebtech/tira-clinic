"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold";

const styles: Record<Variant, string> = {
  primary:
    "bg-espresso text-ivory shadow-soft hover:bg-espresso/90 hover:-translate-y-0.5 focus-visible:outline-espresso",
  secondary:
    "bg-white/80 text-espresso border border-blush-deep/40 hover:border-gold/60 hover:bg-white hover:-translate-y-0.5 focus-visible:outline-gold",
  ghost:
    "bg-transparent text-espresso hover:bg-blush/40 hover:-translate-y-0.5 focus-visible:outline-gold",
  gold: "bg-gold text-espresso shadow-gold hover:bg-gold-soft hover:-translate-y-0.5 focus-visible:outline-gold",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

type ButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  className = "",
  variant = "primary",
  href,
  target,
  rel,
  type = "button",
  disabled,
  onClick,
}: ButtonProps) {
  const classes = `${base} ${styles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
