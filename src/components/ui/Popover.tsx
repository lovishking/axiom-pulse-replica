"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";

/**
 * Popover Root
 */
export const Popover = PopoverPrimitive.Root;

/**
 * Popover Trigger
 */
export const PopoverTrigger = PopoverPrimitive.Trigger;

/**
 * Popover Anchor
 */
export const PopoverAnchor = PopoverPrimitive.Anchor;

/**
 * Popover Content with Axiom Trade styling
 */
export const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 rounded-lg",
        "bg-background-secondary border border-border-light",
        "shadow-xl shadow-black/30",
        "animate-scale-in origin-[var(--radix-popover-content-transform-origin)]",
        "outline-none",
        "min-w-[200px]",
        className
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
));
PopoverContent.displayName = PopoverPrimitive.Content.displayName;

/**
 * Popover Header
 */
export function PopoverHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "px-4 py-3 border-b border-border",
        "flex items-center justify-between",
        className
      )}
      {...props}
    />
  );
}

/**
 * Popover Body
 */
export function PopoverBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4", className)} {...props} />;
}

/**
 * Popover Footer
 */
export function PopoverFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "px-4 py-3 border-t border-border",
        "flex items-center justify-end gap-2",
        className
      )}
      {...props}
    />
  );
}
