import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
}

export default function Button({
  children,
  className,
  isLoading = false,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "w-full rounded-lg bg-indigo-600 px-4 py-3 text-white font-medium transition",
        "hover:bg-indigo-700",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      <>
  {isLoading && (
    <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
  )}

  {isLoading ? "Loading..." : children}
</>
    </button>
  );
}