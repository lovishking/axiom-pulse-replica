"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Badge component with multiple variants
 */
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "outline";
  size?: "sm" | "md" | "lg";
  dot?: boolean;
  pulse?: boolean;
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  dot = false,
  pulse = false,
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: "bg-background-tertiary text-text-secondary border-border",
    success: "bg-accent-green/10 text-accent-green border-accent-green/30",
    warning: "bg-accent-yellow/10 text-accent-yellow border-accent-yellow/30",
    danger: "bg-accent-red/10 text-accent-red border-accent-red/30",
    info: "bg-accent-blue/10 text-accent-blue border-accent-blue/30",
    outline: "bg-transparent text-text-secondary border-border-light",
  };

  const sizeStyles = {
    sm: "text-2xs px-1.5 py-0.5",
    md: "text-xs px-2 py-0.5",
    lg: "text-sm px-2.5 py-1",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5",
        "font-medium rounded-full border",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            variant === "success" && "bg-accent-green",
            variant === "warning" && "bg-accent-yellow",
            variant === "danger" && "bg-accent-red",
            variant === "info" && "bg-accent-blue",
            variant === "default" && "bg-text-muted",
            variant === "outline" && "bg-text-muted",
            pulse && "animate-pulse"
          )}
        />
      )}
      {children}
    </span>
  );
}

/**
 * Status Badge - For connection/sync status
 */
interface StatusBadgeProps {
  status: "online" | "offline" | "syncing" | "error";
  label?: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const statusConfig = {
    online: { variant: "success" as const, text: label ?? "Connected" },
    offline: { variant: "danger" as const, text: label ?? "Disconnected" },
    syncing: { variant: "warning" as const, text: label ?? "Syncing" },
    error: { variant: "danger" as const, text: label ?? "Error" },
  };

  const config = statusConfig[status];

  return (
    <Badge
      variant={config.variant}
      size="sm"
      dot
      pulse={status === "syncing"}
      className={className}
    >
      {config.text}
    </Badge>
  );
}

/**
 * Verification Badge
 */
interface VerificationBadgeProps {
  isVerified: boolean;
  className?: string;
}

export function VerificationBadge({
  isVerified,
  className,
}: VerificationBadgeProps) {
  if (!isVerified) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center",
        "w-4 h-4 rounded-full",
        "bg-accent-blue text-white",
        className
      )}
      title="Verified"
    >
      <svg
        className="w-3 h-3"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
    </span>
  );
}

/**
 * Warning Badge (for honeypots, etc.)
 */
interface WarningBadgeProps {
  type: "honeypot" | "mintable" | "freezable" | "highTax";
  className?: string;
}

export function WarningBadge({ type, className }: WarningBadgeProps) {
  const config = {
    honeypot: { label: "Honeypot", icon: "⚠️" },
    mintable: { label: "Mintable", icon: "🔓" },
    freezable: { label: "Freezable", icon: "❄️" },
    highTax: { label: "High Tax", icon: "💸" },
  };

  const { label, icon } = config[type];

  return (
    <Badge variant="danger" size="sm" className={className}>
      <span>{icon}</span>
      {label}
    </Badge>
  );
}
