"use client";

import React, { memo, useCallback } from "react";
import { cn, formatRelativeTime } from "@/lib/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { openTokenModal, setHoveredToken } from "@/store/slices/uiSlice";
import { TokenInfo } from "./TokenInfo";
import {
  PriceDisplay,
  PercentageChange,
  CompactNumber,
  HoldersDisplay,
} from "./PriceDisplay";
import { BondingProgress } from "@/components/ui/Progress";
import { SimpleTooltip } from "@/components/ui/Tooltip";
import type { Token } from "@/types";

/**
 * Token Table Row component - Displays a single token in the table
 * Highly optimized with memoization for performance
 */
interface TokenRowProps {
  token: Token;
  index: number;
  showProgress?: boolean;
  className?: string;
}

export const TokenRow = memo(function TokenRow({
  token,
  index,
  showProgress = true,
  className,
}: TokenRowProps) {
  const dispatch = useAppDispatch();
  const hoveredTokenId = useAppSelector((state) => state.ui.hoveredTokenId);
  const priceHistory = useAppSelector(
    (state) => state.tokens.priceHistory[token.id]
  );
  const isHovered = hoveredTokenId === token.id;

  // Handlers
  const handleMouseEnter = useCallback(() => {
    dispatch(setHoveredToken(token.id));
  }, [dispatch, token.id]);

  const handleMouseLeave = useCallback(() => {
    dispatch(setHoveredToken(null));
  }, [dispatch]);

  const handleClick = useCallback(() => {
    dispatch(openTokenModal(token));
  }, [dispatch, token]);

  return (
    <tr
      className={cn(
        "group cursor-pointer",
        "border-b border-border/50",
        "transition-colors duration-150",
        "hover:bg-background-hover",
        isHovered && "bg-background-hover",
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Rank */}
      <td className="py-3 px-4 w-12">
        <span className="text-xs text-text-muted font-mono">
          {index + 1}
        </span>
      </td>

      {/* Token Info */}
      <td className="py-3 px-4 min-w-[200px]">
        <TokenInfo
          token={token}
          size="md"
          showBadges={false}
          showAge={false}
        />
      </td>

      {/* Price */}
      <td className="py-3 px-4 text-right">
        <PriceDisplay
          value={token.price}
          previousValue={priceHistory?.previousPrice}
          size="md"
          animated
        />
      </td>

      {/* 24h Change */}
      <td className="py-3 px-4 text-right">
        <PercentageChange value={token.priceChange24h} size="md" />
      </td>

      {/* Market Cap */}
      <td className="py-3 px-4 text-right hidden md:table-cell">
        <CompactNumber value={token.marketCap} size="md" />
      </td>

      {/* Volume */}
      <td className="py-3 px-4 text-right hidden lg:table-cell">
        <CompactNumber value={token.volume24h} size="md" />
      </td>

      {/* Liquidity */}
      <td className="py-3 px-4 text-right hidden xl:table-cell">
        <CompactNumber value={token.liquidity} size="md" />
      </td>

      {/* Holders */}
      <td className="py-3 px-4 text-right hidden lg:table-cell">
        <HoldersDisplay value={token.holders} size="md" />
      </td>

      {/* Age */}
      <td className="py-3 px-4 text-right hidden sm:table-cell">
        <SimpleTooltip
          content={new Date(token.createdAt).toLocaleString()}
        >
          <span className="text-sm text-text-secondary cursor-help">
            {formatRelativeTime(token.createdAt)}
          </span>
        </SimpleTooltip>
      </td>

      {/* Progress (for new-pairs and final-stretch) */}
      {showProgress && (
        <td className="py-3 px-4 w-32 hidden xl:table-cell">
          {token.progress !== undefined && token.progress < 100 ? (
            <BondingProgress progress={token.progress} size="sm" />
          ) : (
            <span className="text-xs text-accent-green">Migrated</span>
          )}
        </td>
      )}

      {/* Actions */}
      <td className="py-3 px-4 w-20">
        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <SimpleTooltip content="Trade">
            <button
              className="p-1.5 rounded hover:bg-background-tertiary text-text-muted hover:text-accent-green transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                // Handle trade action
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </button>
          </SimpleTooltip>
          <SimpleTooltip content="Add to watchlist">
            <button
              className="p-1.5 rounded hover:bg-background-tertiary text-text-muted hover:text-accent-yellow transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                // Handle watchlist action
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </button>
          </SimpleTooltip>
        </div>
      </td>
    </tr>
  );
});

/**
 * Skeleton Row for loading state
 */
export const TokenRowSkeleton = memo(function TokenRowSkeleton({
  showProgress = true,
}: {
  showProgress?: boolean;
}) {
  return (
    <tr className="border-b border-border/50">
      <td className="py-3 px-4">
        <div className="h-4 w-6 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%]" />
      </td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-background-hover animate-shimmer bg-shimmer-gradient bg-[length:200%_100%]" />
          <div className="space-y-1.5">
            <div className="h-4 w-24 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%]" />
            <div className="h-3 w-16 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%]" />
          </div>
        </div>
      </td>
      <td className="py-3 px-4 text-right">
        <div className="h-4 w-20 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%] ml-auto" />
      </td>
      <td className="py-3 px-4 text-right">
        <div className="h-4 w-16 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%] ml-auto" />
      </td>
      <td className="py-3 px-4 text-right hidden md:table-cell">
        <div className="h-4 w-16 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%] ml-auto" />
      </td>
      <td className="py-3 px-4 text-right hidden lg:table-cell">
        <div className="h-4 w-16 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%] ml-auto" />
      </td>
      <td className="py-3 px-4 text-right hidden xl:table-cell">
        <div className="h-4 w-16 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%] ml-auto" />
      </td>
      <td className="py-3 px-4 text-right hidden lg:table-cell">
        <div className="h-4 w-12 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%] ml-auto" />
      </td>
      <td className="py-3 px-4 text-right hidden sm:table-cell">
        <div className="h-4 w-12 bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%] ml-auto" />
      </td>
      {showProgress && (
        <td className="py-3 px-4 hidden xl:table-cell">
          <div className="h-2 w-full bg-background-hover rounded animate-shimmer bg-shimmer-gradient bg-[length:200%_100%]" />
        </td>
      )}
      <td className="py-3 px-4 w-20" />
    </tr>
  );
});
