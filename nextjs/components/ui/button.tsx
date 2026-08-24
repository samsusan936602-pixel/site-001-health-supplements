"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const variants: Record<Variant, string> = {
  primary: "border border-cobalt bg-cobalt text-white hover:bg-ink hover:border-ink",
  secondary: "border border-ink bg-citron text-ink hover:bg-ink hover:text-white",
  outline: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-white",
  ghost: "border border-transparent text-ink hover:border-ink",
  danger: "border border-danger bg-danger text-white hover:bg-ink hover:border-ink",
};

const sizes: Record<Size, string> = {
  sm: "min-h-9 px-3 py-2 text-[11px]",
  md: "min-h-11 px-5 py-3 text-xs",
  lg: "min-h-12 px-6 py-3.5 text-xs",
  xl: "min-h-14 px-8 py-4 text-sm",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", href, fullWidth, className, children, ...props }, ref) => {
    const classes = cn("btn-brand inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45", variants[variant], sizes[size], fullWidth && "w-full", className);
    if (href) return <Link href={href} className={classes}>{children}</Link>;
    return <button ref={ref} className={classes} {...props}>{children}</button>;
  }
);
Button.displayName = "Button";
