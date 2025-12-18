"use client";

import { type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "icon" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: `
    bg-linear-to-r from-amber-500 to-orange-500
    text-lg font-bold text-zinc-900
    shadow-lg shadow-amber-500/25
    hover:from-amber-400 hover:to-orange-400 hover:shadow-amber-500/40
    active:scale-[0.98]
    disabled:opacity-70 disabled:cursor-not-allowed
  `,
  icon: `
    border border-zinc-700 bg-zinc-800 text-zinc-400
    hover:border-amber-500/50 hover:bg-zinc-700 hover:text-white
    disabled:cursor-not-allowed disabled:opacity-50
  `,
  ghost: `
    text-zinc-500
    hover:bg-red-500/10 hover:text-red-400
    disabled:cursor-not-allowed disabled:opacity-50
  `,
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 w-9 rounded-lg",
  md: "h-10 w-10 rounded-lg",
  lg: "w-full rounded-xl py-4",
};

const Button = ({
  variant = "primary",
  size = "lg",
  loading = false,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <button
      disabled={isDisabled}
      className={`
        flex flex-row items-center justify-center
        transition-all duration-300
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      aria-busy={loading}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

