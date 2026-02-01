"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/utils/utils";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  size?: ButtonSize;
}

const baseStyles = `
  inline-flex items-center justify-center
  font-bold rounded-lg border-2

  bg-emerald-800
  text-white
  border-lime-500

  transition-colors duration-200

  hover:bg-emerald-700
  hover:border-lime-400

  active:bg-emerald-600
  active:border-lime-300

  focus-visible:outline-none
  focus-visible:ring-2
  focus-visible:ring-lime-400/40
  focus-visible:ring-offset-2
`;

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  href,
  className,
  size = "md",
  children,
  disabled,
  ...props
}: ButtonProps) {
  const classes = cn(
    baseStyles,
    sizes[size],
    disabled && "opacity-60 pointer-events-none",
    className
  );

  /* ---------- LINK ---------- */
  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        role="button"
        aria-disabled={disabled}
      >
        {children}
      </Link>
    );
  }

  /* ---------- BUTTON ---------- */
  return (
    <button
      type="button"
      className={classes}
      disabled={disabled}
      aria-disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
