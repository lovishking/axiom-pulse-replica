"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

/**
 * Tabs Root
 */
export const Tabs = TabsPrimitive.Root;

/**
 * Tabs List - Container for tab triggers
 */
export const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex items-center gap-1",
      "p-1 rounded-lg",
      "bg-background-secondary border border-border",
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

/**
 * Tabs Trigger - Individual tab button
 */
export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> & {
    count?: number;
  }
>(({ className, children, count, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center gap-2",
      "px-4 py-2 rounded-md",
      "text-sm font-medium",
      "text-text-secondary",
      "transition-all duration-200",
      "hover:text-text-primary",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pulse-primary",
      "disabled:pointer-events-none disabled:opacity-50",
      "data-[state=active]:bg-background-hover",
      "data-[state=active]:text-text-primary",
      "data-[state=active]:shadow-sm",
      className
    )}
    {...props}
  >
    {children}
    {count !== undefined && (
      <span
        className={cn(
          "px-1.5 py-0.5 rounded text-2xs",
          "bg-background-tertiary text-text-muted",
          "data-[state=active]:bg-pulse-primary/20 data-[state=active]:text-pulse-primary"
        )}
      >
        {count}
      </span>
    )}
  </TabsPrimitive.Trigger>
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

/**
 * Tabs Content - Content for each tab
 */
export const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4",
      "focus-visible:outline-none",
      "animate-fade-in",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;
