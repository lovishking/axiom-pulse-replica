"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button variants using class-variance-authority
 */
const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-lg font-medium",
    "transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pulse-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:scale-[0.98]",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-pulse-primary text-white",
          "hover:bg-pulse-secondary",
          "shadow-sm shadow-pulse-primary/20",
        ],
        secondary: [
          "bg-background-tertiary text-text-primary",
          "border border-border-light",
          "hover:bg-background-hover hover:border-border-accent",
        ],
        ghost: [
          "bg-transparent text-text-secondary",
          "hover:bg-background-hover hover:text-text-primary",
        ],
        outline: [
          "bg-transparent text-text-primary",
          "border border-border-light",
          "hover:bg-background-hover",
        ],
        success: [
          "bg-accent-green text-white",
          "hover:bg-accent-greenDark",
          "shadow-sm shadow-accent-green/20",
        ],
        danger: [
          "bg-accent-red text-white",
          "hover:bg-accent-redDark",
          "shadow-sm shadow-accent-red/20",
        ],
        link: [
          "bg-transparent text-pulse-primary",
          "underline-offset-4 hover:underline",
          "p-0 h-auto",
        ],
      },
      size: {
        xs: "h-7 px-2.5 text-xs",
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-6 text-base",
        xl: "h-12 px-8 text-base",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-xs": "h-6 w-6",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

/**
 * Button component with multiple variants and sizes
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, loading = false, children, disabled, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled ?? loading}
        {...props}
      >
        {loading ? (
          <>
            <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
            <span className="sr-only">Loading...</span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
