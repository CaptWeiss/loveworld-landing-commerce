import React from "react";
import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
};

const baseStyles =
  "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[--color-primary] text-white hover:bg-[--color-primary-900] focus-visible:ring-[--color-primary] ring-offset-white",
  secondary:
    "bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-700 ring-offset-white",
  ghost:
    "bg-transparent text-gray-900 hover:bg-gray-100 focus-visible:ring-gray-300 ring-offset-white",
  outline:
    "bg-transparent text-gray-900 border border-gray-300 hover:bg-gray-50 focus-visible:ring-gray-300 ring-offset-white",
};

const sizeStyles = {
  sm: "h-9 px-4 text-[14px]",
  md: "h-11 px-6 text-[16px]",
  lg: "h-12 px-7 text-[16px]",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    />
  );
}

export default Button;


