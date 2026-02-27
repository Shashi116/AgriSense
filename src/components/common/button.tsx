"use client";

import classNames from "classnames";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import * as React from "react";
import { twMerge } from "tailwind-merge";

type Variant =
  | "default"
  | "light"
  | "outline"
  | "danger"
  | "dangerOutline"
  | "link"
  | "primaryDark";
type Size = "xxs" | "xs" | "sm" | "lg" | "xl" | "xxl";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant | null;
  size?: Size;
  icon?: React.FC<React.ComponentProps<"svg">>;
  iconPosition?: "left" | "right";
  label?: string;
  isLoading?: boolean;
  shouldNavigateBack?: boolean;
  labelClassName?: string;
  between?: boolean;
}

const InlineSpinner = ({ color }: { color: "gray" | "info" }) => {
  const colorClass = color === "gray" ? "text-gray-200" : "text-blue-600";

  return (
    <svg
      aria-label="Loading"
      role="status"
      className={twMerge("h-4 w-4 animate-spin", colorClass)}
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
};

const getButtonStyles = (variant: Variant, disabled: boolean) => {
  const baseStyles =
    "rounded-lg px-3 py-2 text-center text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-900 group h-10 relative flex items-center justify-center transition-all focus:z-10";

  const disabledStyles = classNames({
    "cursor-not-allowed shadow-none text-white bg-gray-200 dark:bg-gray-700 dark:text-gray-400":
      true,
    "bg-transparent text-black": variant === "link",
  });

  const variantStyles: Record<Variant, string> = {
    default:
      "text-white bg-blue-700 hover:bg-blue-800 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800",
    light:
      "text-gray-900 bg-white border border-gray-300 hover:bg-gray-100 focus:ring-gray-100 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700",
    outline:
      "text-gray-900 bg-white border border-gray-700 dark:bg-gray-800 dark:text-white dark:border-blue-700",
    danger:
      "text-white bg-red-700 border border-red-700 hover:bg-red-800 focus:ring-red-700 dark:bg-red-700 dark:border-red-700 dark:hover:bg-red-800 dark:focus:ring-red-800",
    dangerOutline:
      "text-red-900 dark:text-white bg-transparent hover:bg-red-700 dark:hover:bg-red-700 border border-red-700 focus:ring-blue-300",
    primaryDark:
      "text-white bg-gray-800 hover:bg-gray-800 focus:ring-gray-300 focus:ring-gray-100 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700  dark:focus:ring-gray-700",
    link: "text-gray-900 dark:text-white underline hover:bg-gray-50 hover:opacity-40 dark:hover:bg-gray-800",
  };

  return twMerge(baseStyles, disabled ? disabledStyles : variantStyles[variant]);
};

const getSizeStyles = (size: Size) => {
  const sizeStyles: Record<Size, string> = {
    xxs: "px-2 py-0 text-xs leading-none h-8",
    xs: "px-3 py-2 text-xs",
    sm: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base",
    xl: "px-6 py-3 text-base",
    xxl: "px-8 py-5 text-lg",
  };
  return sizeStyles[size];
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "lg",
      icon: Icon,
      iconPosition = "left",
      label,
      onClick,
      shouldNavigateBack,
      isLoading,
      labelClassName,
      disabled,
      between = false,
      type,
      ...props
    },
    ref,
  ) => {
    const router = useRouter();
    const { resolvedTheme } = useTheme();

    const buttonStyles = getButtonStyles(
      variant || "default",
      disabled ?? false,
    );
    const sizeStyles = getSizeStyles(size);
    const spinnerColor = resolvedTheme === "dark" ? "gray" : "info";

    return (
      <button
        className={twMerge(buttonStyles, sizeStyles, className)}
        ref={ref}
        onClick={(e) => (shouldNavigateBack ? router.back() : onClick?.(e))}
        disabled={disabled}
        type={type ?? "button"}
        {...props}
      >
        {label || isLoading ? (
          <div
            className={twMerge(
              "pointer-events-auto flex w-full items-center gap-x-4",
              between ? "justify-between" : "justify-center",
            )}
          >
            {Icon && iconPosition === "left" && <Icon className="text-xl" />}
            <span className={labelClassName}>{label}</span>
            {Icon && iconPosition === "right" && <Icon className="text-xl" />}
            {isLoading && <InlineSpinner color={spinnerColor} />}
          </div>
        ) : (
          props.children
        )}
      </button>
    );
  },
);
Button.displayName = "Button";

export { Button };

