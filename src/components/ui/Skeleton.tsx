"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Skeleton loading component with shimmer animation
 */
interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "circle" | "rounded";
  animate?: boolean;
}

export function Skeleton({
  className,
  variant = "default",
  animate = true,
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(
        "bg-background-hover",
        animate && "animate-shimmer bg-shimmer-gradient bg-[length:200%_100%]",
        variant === "circle" && "rounded-full",
        variant === "rounded" && "rounded-lg",
        variant === "default" && "rounded",
        className
      )}
      {...props}
    />
  );
}

/**
 * Skeleton text line
 */
interface SkeletonTextProps {
  lines?: number;
  className?: string;
  lineClassName?: string;
}

export function SkeletonText({
  lines = 3,
  className,
  lineClassName,
}: SkeletonTextProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn(
            "h-4",
            i === lines - 1 && "w-3/4", // Last line shorter
            lineClassName
          )}
        />
      ))}
    </div>
  );
}

/**
 * Skeleton for table rows
 */
interface SkeletonTableRowProps {
  columns?: number;
  className?: string;
}

export function SkeletonTableRow({
  columns = 8,
  className,
}: SkeletonTableRowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 px-4 py-3 border-b border-border",
        className
      )}
    >
      {/* Token info */}
      <div className="flex items-center gap-3 min-w-[200px]">
        <Skeleton className="h-8 w-8" variant="circle" />
        <div className="space-y-1.5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
      
      {/* Data columns */}
      {Array.from({ length: columns - 1 }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn(
            "h-4",
            i === 0 && "w-20",
            i === 1 && "w-16",
            i > 1 && "w-16"
          )}
        />
      ))}
    </div>
  );
}

/**
 * Skeleton for token card
 */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "p-4 rounded-lg bg-background-card border border-border",
        className
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        <Skeleton className="h-10 w-10" variant="circle" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-5 w-20" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-5 w-16" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-5 w-20" />
        </div>
        <div className="space-y-1">
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-5 w-16" />
        </div>
      </div>
    </div>
  );
}

/**
 * Full table skeleton
 */
interface SkeletonTableProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export function SkeletonTable({
  rows = 10,
  columns = 8,
  className,
}: SkeletonTableProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-3 border-b border-border bg-background-secondary">
        <Skeleton className="h-4 w-32" />
        {Array.from({ length: columns - 1 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-16" />
        ))}
      </div>
      
      {/* Rows */}
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonTableRow key={i} columns={columns} />
      ))}
    </div>
  );
}
