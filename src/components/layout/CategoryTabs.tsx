"use client";

import React, { memo } from "react";
import { cn } from "@/lib/utils";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setActiveCategory } from "@/store/slices/tokenSlice";
import { TOKEN_CATEGORIES } from "@/lib/constants";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import type { TokenCategory } from "@/types";

/**
 * Category Tabs component - For switching between token categories
 */
interface CategoryTabsProps {
  className?: string;
}

export const CategoryTabs = memo(function CategoryTabs({
  className,
}: CategoryTabsProps) {
  const dispatch = useAppDispatch();
  const activeCategory = useAppSelector((state) => state.tokens.activeCategory);
  const counts = useAppSelector((state) => ({
    "new-pairs": state.tokens.newPairs.length,
    "final-stretch": state.tokens.finalStretch.length,
    "migrated": state.tokens.migrated.length,
  }));

  const handleCategoryChange = (value: string) => {
    dispatch(setActiveCategory(value as TokenCategory));
  };

  return (
    <Tabs
      value={activeCategory}
      onValueChange={handleCategoryChange}
      className={className}
    >
      <TabsList className="w-full sm:w-auto overflow-x-auto">
        {TOKEN_CATEGORIES.map((category) => (
          <TabsTrigger
            key={category.id}
            value={category.id}
            count={counts[category.id]}
            className="min-w-max"
          >
            <span className="hidden sm:inline">{category.icon}</span>
            <span>{category.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
});

/**
 * Toolbar component - Contains filters, search, and view options
 */
interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
  filteredCount: number;
  className?: string;
}

export const Toolbar = memo(function Toolbar({
  searchQuery,
  onSearchChange,
  totalCount,
  filteredCount,
  className,
}: ToolbarProps) {
  const isFiltered = filteredCount < totalCount;

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row items-stretch sm:items-center gap-4",
        className
      )}
    >
      {/* Search Input */}
      <div className="relative flex-1 max-w-md">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tokens..."
          className={cn(
            "w-full h-10 pl-10 pr-4 rounded-lg",
            "bg-background-tertiary border border-border-light",
            "text-sm text-text-primary placeholder:text-text-muted",
            "focus:outline-none focus:ring-2 focus:ring-pulse-primary/50 focus:border-pulse-primary",
            "transition-colors duration-200"
          )}
        />
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-background-hover rounded transition-colors"
          >
            <svg
              className="w-3 h-3 text-text-muted"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Count Display */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-text-secondary">
          {isFiltered ? (
            <>
              <span className="font-medium text-text-primary">
                {filteredCount}
              </span>
              {" / "}
              {totalCount} tokens
            </>
          ) : (
            <>
              <span className="font-medium text-text-primary">
                {totalCount}
              </span>{" "}
              tokens
            </>
          )}
        </span>

        {/* View Toggle (future feature) */}
        <div className="hidden sm:flex items-center gap-1 p-1 bg-background-tertiary rounded-lg">
          <button
            className={cn(
              "p-1.5 rounded",
              "bg-background-hover text-text-primary"
            )}
            title="Table View"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 10h16M4 14h16M4 18h16"
              />
            </svg>
          </button>
          <button
            className={cn(
              "p-1.5 rounded",
              "text-text-muted hover:text-text-primary"
            )}
            title="Card View"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
});

export { CategoryTabs as default };
