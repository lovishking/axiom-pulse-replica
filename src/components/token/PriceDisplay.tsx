"use client";

import React, { memo, useMemo, useRef, useEffect, useState } from "react";
import { cn, formatCurrency, formatPercentage, formatCompactNumber } from "@/lib/utils";
import { PRICE_FLASH_DURATION } from "@/lib/constants";

/**
 * Price Display component with flash animation on changes
 */
interface PriceDisplayProps {
  value: number;
  previousValue?: number;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  prefix?: string;
  className?: string;
}

export const PriceDisplay = memo(function PriceDisplay({
  value,
  previousValue,
  size = "md",
  animated = true,
  prefix = "$",
  className,
}: PriceDisplayProps) {
  const [flashDirection, setFlashDirection] = useState<"up" | "down" | null>(null);
  const prevValueRef = useRef(previousValue ?? value);

  // Determine direction of price change
  useEffect(() => {
    if (!animated) return;

    const prev = prevValueRef.current;
    if (value !== prev) {
      const direction = value > prev ? "up" : "down";
      setFlashDirection(direction);
      prevValueRef.current = value;

      // Clear flash after animation duration
      const timer = setTimeout(() => {
        setFlashDirection(null);
      }, PRICE_FLASH_DURATION);

      return () => clearTimeout(timer);
    }
  }, [value, animated]);

  const sizeStyles = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base font-medium",
  };

  // Format price based on value magnitude
  const formattedPrice = useMemo(() => {
    if (value === 0) return `${prefix}0.00`;
    
    if (value < 0.000001) {
      // Scientific notation for very small values
      return `${prefix}${value.toExponential(2)}`;
    }
    
    if (value < 0.01) {
      // Show more decimals for small values
      return `${prefix}${value.toFixed(6)}`;
    }
    
    if (value < 1) {
      return `${prefix}${value.toFixed(4)}`;
    }
    
    if (value < 1000) {
      return `${prefix}${value.toFixed(2)}`;
    }
    
    // Use compact notation for large values
    return formatCurrency(value);
  }, [value, prefix]);

  return (
    <span
      className={cn(
        "font-mono tabular-nums transition-colors duration-300",
        sizeStyles[size],
        flashDirection === "up" && "animate-price-up text-accent-green",
        flashDirection === "down" && "animate-price-down text-accent-red",
        !flashDirection && "text-text-primary",
        className
      )}
    >
      {formattedPrice}
    </span>
  );
});

/**
 * Percentage Change component with color coding
 */
interface PercentageChangeProps {
  value: number;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  showSign?: boolean;
  className?: string;
}

export const PercentageChange = memo(function PercentageChange({
  value,
  size = "md",
  showIcon = true,
  showSign = true,
  className,
}: PercentageChangeProps) {
  const isPositive = value >= 0;
  const isNeutral = Math.abs(value) < 0.01;

  const sizeStyles = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base font-medium",
  };

  const iconSizeStyles = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 font-mono tabular-nums",
        sizeStyles[size],
        isNeutral && "text-text-muted",
        !isNeutral && isPositive && "text-accent-green",
        !isNeutral && !isPositive && "text-accent-red",
        className
      )}
    >
      {showIcon && !isNeutral && (
        <svg
          className={cn(
            iconSizeStyles[size],
            !isPositive && "rotate-180"
          )}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
            clipRule="evenodd"
          />
        </svg>
      )}
      {showSign ? formatPercentage(value) : `${Math.abs(value).toFixed(2)}%`}
    </span>
  );
});

/**
 * Compact Number Display (for market cap, volume, etc.)
 */
interface CompactNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const CompactNumber = memo(function CompactNumber({
  value,
  prefix = "$",
  suffix,
  size = "md",
  className,
}: CompactNumberProps) {
  const sizeStyles = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  const formattedValue = useMemo(() => {
    return `${prefix}${formatCompactNumber(value)}${suffix ?? ""}`;
  }, [value, prefix, suffix]);

  return (
    <span
      className={cn(
        "font-mono tabular-nums text-text-primary",
        sizeStyles[size],
        className
      )}
    >
      {formattedValue}
    </span>
  );
});

/**
 * Volume Display with 24h indicator
 */
interface VolumeDisplayProps {
  value: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export const VolumeDisplay = memo(function VolumeDisplay({
  value,
  size = "md",
  showLabel = false,
  className,
}: VolumeDisplayProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <CompactNumber value={value} size={size} />
      {showLabel && (
        <span className="text-2xs text-text-muted">24h</span>
      )}
    </div>
  );
});

/**
 * Market Cap Display with tooltip
 */
interface MarketCapDisplayProps {
  value: number;
  size?: "sm" | "md" | "lg";
  showFull?: boolean;
  className?: string;
}

export const MarketCapDisplay = memo(function MarketCapDisplay({
  value,
  size = "md",
  className,
}: MarketCapDisplayProps) {
  return (
    <CompactNumber
      value={value}
      size={size}
      className={className}
    />
  );
});

/**
 * Holders Count Display
 */
interface HoldersDisplayProps {
  value: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const HoldersDisplay = memo(function HoldersDisplay({
  value,
  size = "md",
  className,
}: HoldersDisplayProps) {
  const sizeStyles = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  const formattedValue = useMemo(() => {
    if (value >= 1000) {
      return formatCompactNumber(value);
    }
    return value.toLocaleString();
  }, [value]);

  return (
    <span
      className={cn(
        "font-mono tabular-nums text-text-primary",
        sizeStyles[size],
        className
      )}
    >
      {formattedValue}
    </span>
  );
});
