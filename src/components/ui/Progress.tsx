"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Progress bar component
 */
interface ProgressProps {
  value: number; // 0-100
  max?: number;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "success" | "warning" | "danger" | "gradient";
  showLabel?: boolean;
  className?: string;
  animated?: boolean;
}

export function Progress({
  value,
  max = 100,
  size = "md",
  variant = "default",
  showLabel = false,
  className,
  animated = false,
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const sizeStyles = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3",
  };

  const variantStyles = {
    default: "bg-pulse-primary",
    success: "bg-accent-green",
    warning: "bg-accent-yellow",
    danger: "bg-accent-red",
    gradient: "bg-gradient-to-r from-pulse-primary to-pulse-secondary",
  };

  // Dynamic color based on percentage
  const getAutoColor = () => {
    if (percentage >= 80) return "bg-accent-green";
    if (percentage >= 50) return "bg-accent-yellow";
    return "bg-pulse-primary";
  };

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "w-full rounded-full overflow-hidden",
          "bg-background-tertiary",
          sizeStyles[size]
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            variant === "default" ? getAutoColor() : variantStyles[variant],
            animated && "animate-pulse"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-text-secondary mt-1">
          {percentage.toFixed(1)}%
        </span>
      )}
    </div>
  );
}

/**
 * Circular progress indicator
 */
interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  showValue?: boolean;
}

export function CircularProgress({
  value,
  max = 100,
  size = 40,
  strokeWidth = 4,
  className,
  showValue = true,
}: CircularProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className={cn("relative inline-flex", className)}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-background-tertiary"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={cn(
            "transition-all duration-500 ease-out",
            percentage >= 80 && "text-accent-green",
            percentage >= 50 && percentage < 80 && "text-accent-yellow",
            percentage < 50 && "text-pulse-primary"
          )}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xs font-medium text-text-primary">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Bonding curve progress (specific to token trading)
 */
interface BondingProgressProps {
  progress: number; // 0-100
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function BondingProgress({
  progress,
  className,
  size = "md",
}: BondingProgressProps) {
  const isNearComplete = progress >= 90;
  const isComplete = progress >= 100;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Progress
        value={progress}
        size={size}
        variant={isComplete ? "success" : isNearComplete ? "warning" : "gradient"}
        className="flex-1"
      />
      <span
        className={cn(
          "text-xs font-medium min-w-[40px] text-right",
          isComplete && "text-accent-green",
          isNearComplete && !isComplete && "text-accent-yellow",
          !isNearComplete && "text-text-secondary"
        )}
      >
        {progress.toFixed(1)}%
      </span>
    </div>
  );
}
