"use client";

import React, { memo, useCallback, useMemo } from "react";
import { cn } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSort } from "@/store/slices/tokenSlice";
import { TokenRow, TokenRowSkeleton } from "./TokenRow";
import { SimpleTooltip } from "@/components/ui/Tooltip";
import type { Token, SortColumn, SortDirection } from "@/types";
import { TABLE_COLUMNS } from "@/lib/constants";

/**
 * Table Header Cell with sorting functionality
 */
interface TableHeaderCellProps {
  column: (typeof TABLE_COLUMNS)[number];
  currentSort: { column: SortColumn; direction: SortDirection };
  onSort: (column: SortColumn) => void;
}

const TableHeaderCell = memo(function TableHeaderCell({
  column,
  currentSort,
  onSort,
}: TableHeaderCellProps) {
  const isSorted = currentSort.column === column.id;
  const isAsc = currentSort.direction === "asc";

  const handleClick = useCallback(() => {
    if (column.sortable) {
      onSort(column.id);
    }
  }, [column.id, column.sortable, onSort]);

  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right justify-end",
  };

  return (
    <th
      className={cn(
        "py-3 px-4",
        "text-xs font-medium text-text-muted uppercase tracking-wider",
        "border-b border-border",
        "bg-background-secondary",
        "sticky top-0 z-10",
        column.sortable && "cursor-pointer select-none hover:text-text-primary",
        column.hideOnMobile && "hidden lg:table-cell",
        alignClass[column.align]
      )}
      onClick={handleClick}
    >
      <div
        className={cn(
          "flex items-center gap-1",
          column.align === "right" && "justify-end",
          column.align === "center" && "justify-center"
        )}
      >
        <span className="hidden sm:inline">{column.label}</span>
        <span className="sm:hidden">{column.shortLabel ?? column.label}</span>
        
        {column.sortable && (
          <span
            className={cn(
              "transition-transform duration-200",
              isSorted ? "opacity-100" : "opacity-0 group-hover:opacity-50"
            )}
          >
            <svg
              className={cn(
                "w-3 h-3",
                isSorted && !isAsc && "rotate-180"
              )}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        )}
      </div>
    </th>
  );
});

/**
 * Token Table component - Main table for displaying tokens
 */
interface TokenTableProps {
  tokens: Token[];
  isLoading?: boolean;
  showProgress?: boolean;
  className?: string;
}

export const TokenTable = memo(function TokenTable({
  tokens,
  isLoading = false,
  showProgress = true,
  className,
}: TokenTableProps) {
  const dispatch = useAppDispatch();
  const sort = useAppSelector((state) => state.tokens.sort);

  const handleSort = useCallback(
    (column: SortColumn) => {
      dispatch(toggleSort(column));
    },
    [dispatch]
  );

  // Visible columns based on category
  const visibleColumns = useMemo(() => {
    return TABLE_COLUMNS.filter((col) => {
      if (col.id === "progress" && !showProgress) return false;
      return true;
    });
  }, [showProgress]);

  return (
    <div
      className={cn(
        "w-full overflow-x-auto",
        "rounded-lg border border-border",
        "bg-background-card",
        className
      )}
    >
      <table className="w-full min-w-[800px]">
        <thead>
          <tr>
            {/* Rank column */}
            <th className="py-3 px-4 w-12 text-left text-xs font-medium text-text-muted uppercase border-b border-border bg-background-secondary sticky top-0 z-10">
              #
            </th>
            
            {visibleColumns.map((column) => (
              <TableHeaderCell
                key={column.id}
                column={column}
                currentSort={sort}
                onSort={handleSort}
              />
            ))}
            
            {/* Actions column */}
            <th className="py-3 px-4 w-20 border-b border-border bg-background-secondary sticky top-0 z-10" />
          </tr>
        </thead>
        
        <tbody>
          {isLoading ? (
            // Show skeleton rows while loading
            Array.from({ length: 10 }).map((_, i) => (
              <TokenRowSkeleton key={i} showProgress={showProgress} />
            ))
          ) : tokens.length === 0 ? (
            // Empty state
            <tr>
              <td
                colSpan={visibleColumns.length + 2}
                className="py-16 text-center"
              >
                <div className="flex flex-col items-center gap-3">
                  <svg
                    className="w-12 h-12 text-text-muted"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-text-secondary text-sm">
                    No tokens found
                  </p>
                  <p className="text-text-muted text-xs">
                    Try adjusting your filters or search query
                  </p>
                </div>
              </td>
            </tr>
          ) : (
            // Token rows
            tokens.map((token, index) => (
              <TokenRow
                key={token.id}
                token={token}
                index={index}
                showProgress={showProgress}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
});

/**
 * Table Header component (for responsive mobile header)
 */
interface TableHeaderProps {
  totalCount: number;
  filteredCount: number;
  lastUpdated: number | null;
  className?: string;
}

export const TableHeader = memo(function TableHeader({
  totalCount,
  filteredCount,
  lastUpdated,
  className,
}: TableHeaderProps) {
  const isFiltered = filteredCount < totalCount;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4",
        "py-3 px-4",
        "border-b border-border",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm text-text-secondary">
          {isFiltered ? (
            <>
              Showing{" "}
              <span className="font-medium text-text-primary">
                {filteredCount}
              </span>{" "}
              of {totalCount} tokens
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
      </div>

      {lastUpdated && (
        <SimpleTooltip content={new Date(lastUpdated).toLocaleTimeString()}>
          <span className="text-xs text-text-muted cursor-help">
            Updated {Math.floor((Date.now() - lastUpdated) / 1000)}s ago
          </span>
        </SimpleTooltip>
      )}
    </div>
  );
});
