"use client";

import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantClasses = {
  primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-200 hover:shadow-md hover:shadow-blue-200 focus-visible:ring-blue-500",
  secondary: "bg-neutral-100 text-neutral-800 hover:bg-neutral-200 focus-visible:ring-neutral-400",
  outline: "bg-transparent text-blue-600 border-2 border-blue-600 hover:bg-blue-50 focus-visible:ring-blue-500",
  ghost: "bg-transparent text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 focus-visible:ring-neutral-400",
  danger: "bg-red-500 text-white hover:bg-red-600 shadow-sm shadow-red-200 focus-visible:ring-red-500",
};

const sizeClasses = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-xl",
  md: "h-10 px-5 text-sm gap-2 rounded-2xl",
  lg: "h-12 px-7 text-[15px] gap-2.5 rounded-2xl",
  icon: "h-10 w-10 rounded-2xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = "primary", size = "md", loading = false,
  leftIcon, rightIcon, fullWidth = false, disabled, className, children, ...props
}, ref) => {
  const isDisabled = disabled || loading;
  return (
    <button
      ref={ref}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-all duration-200",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed select-none",
        !isDisabled && "active:scale-[0.97]",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
      style={{ letterSpacing: "-0.01em" }}
      {...props}
    >
      {loading
        ? <Loader2 className="animate-spin" size={size === "sm" ? 13 : size === "lg" ? 17 : 15} aria-hidden="true" />
        : leftIcon && <span className="shrink-0" aria-hidden="true">{leftIcon}</span>}
      {children && <span>{children}</span>}
      {!loading && rightIcon && <span className="shrink-0" aria-hidden="true">{rightIcon}</span>}
    </button>
  );
});

Button.displayName = "Button";
export default Button;
