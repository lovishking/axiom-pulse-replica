import { useCallback, useMemo } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  setTokens,
  setActiveCategory,
  toggleSort,
  setFilters,
  setSearchQuery,
  batchUpdatePrices,
  clearOldPriceHistory,
} from "@/store/slices/tokenSlice";
import type { Token, TokenCategory, FilterConfig, SortConfig } from "@/types";

/**
 * Custom hook for accessing and manipulating token data
 * Provides memoized selectors and action dispatchers
 */
export function useTokens() {
  const dispatch = useAppDispatch();
  
  // Selectors
  const newPairs = useAppSelector((state) => state.tokens.newPairs);
  const finalStretch = useAppSelector((state) => state.tokens.finalStretch);
  const migrated = useAppSelector((state) => state.tokens.migrated);
  const activeCategory = useAppSelector((state) => state.tokens.activeCategory);
  const sort = useAppSelector((state) => state.tokens.sort);
  const filters = useAppSelector((state) => state.tokens.filters);
  const searchQuery = useAppSelector((state) => state.tokens.searchQuery);
  const isLoading = useAppSelector((state) => state.tokens.isLoading);
  const isRefreshing = useAppSelector((state) => state.tokens.isRefreshing);
  const error = useAppSelector((state) => state.tokens.error);
  const priceHistory = useAppSelector((state) => state.tokens.priceHistory);
  const lastUpdated = useAppSelector((state) => state.tokens.lastUpdated);

  // Get tokens for active category
  const activeTokens = useMemo(() => {
    switch (activeCategory) {
      case "new-pairs":
        return newPairs;
      case "final-stretch":
        return finalStretch;
      case "migrated":
        return migrated;
      default:
        return newPairs;
    }
  }, [activeCategory, newPairs, finalStretch, migrated]);

  // Apply search filter
  const searchedTokens = useMemo(() => {
    if (!searchQuery.trim()) return activeTokens;
    
    const query = searchQuery.toLowerCase();
    return activeTokens.filter(
      (token) =>
        token.name.toLowerCase().includes(query) ||
        token.symbol.toLowerCase().includes(query) ||
        token.address.toLowerCase().includes(query)
    );
  }, [activeTokens, searchQuery]);

  // Apply filters
  const filteredTokens = useMemo(() => {
    return searchedTokens.filter((token) => {
      if (filters.minMarketCap && token.marketCap < filters.minMarketCap) return false;
      if (filters.maxMarketCap && token.marketCap > filters.maxMarketCap) return false;
      if (filters.minVolume && token.volume24h < filters.minVolume) return false;
      if (filters.minLiquidity && token.liquidity < filters.minLiquidity) return false;
      if (filters.minHolders && token.holders < filters.minHolders) return false;
      if (filters.showVerifiedOnly && !token.isVerified) return false;
      if (filters.hideHoneypots && token.isHoneypot) return false;
      if (filters.hideMintable && token.isMintable) return false;
      return true;
    });
  }, [searchedTokens, filters]);

  // Apply sorting
  const sortedTokens = useMemo(() => {
    const sorted = [...filteredTokens];
    const { column, direction } = sort;
    const multiplier = direction === "asc" ? 1 : -1;

    sorted.sort((a, b) => {
      let comparison = 0;
      
      switch (column) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "price":
          comparison = a.price - b.price;
          break;
        case "priceChange":
          comparison = a.priceChange24h - b.priceChange24h;
          break;
        case "marketCap":
          comparison = a.marketCap - b.marketCap;
          break;
        case "volume":
          comparison = a.volume24h - b.volume24h;
          break;
        case "liquidity":
          comparison = a.liquidity - b.liquidity;
          break;
        case "holders":
          comparison = a.holders - b.holders;
          break;
        case "age":
          comparison = a.createdAt - b.createdAt;
          break;
        case "progress":
          comparison = (a.progress ?? 0) - (b.progress ?? 0);
          break;
        default:
          comparison = 0;
      }
      
      return comparison * multiplier;
    });

    return sorted;
  }, [filteredTokens, sort]);

  // Actions
  const handleSetTokens = useCallback(
    (category: TokenCategory, tokens: Token[]) => {
      dispatch(setTokens({ category, tokens }));
    },
    [dispatch]
  );

  const handleSetCategory = useCallback(
    (category: TokenCategory) => {
      dispatch(setActiveCategory(category));
    },
    [dispatch]
  );

  const handleToggleSort = useCallback(
    (column: SortConfig["column"]) => {
      dispatch(toggleSort(column));
    },
    [dispatch]
  );

  const handleSetFilters = useCallback(
    (newFilters: FilterConfig) => {
      dispatch(setFilters(newFilters));
    },
    [dispatch]
  );

  const handleSetSearch = useCallback(
    (query: string) => {
      dispatch(setSearchQuery(query));
    },
    [dispatch]
  );

  const handlePriceUpdates = useCallback(
    (updates: Parameters<typeof batchUpdatePrices>[0]) => {
      dispatch(batchUpdatePrices(updates));
      // Schedule cleanup of old price history
      setTimeout(() => {
        dispatch(clearOldPriceHistory());
      }, 1000);
    },
    [dispatch]
  );

  // Get price direction for a token
  const getPriceDirection = useCallback(
    (tokenId: string): "up" | "down" | "stable" => {
      return priceHistory[tokenId]?.direction ?? "stable";
    },
    [priceHistory]
  );

  return {
    // Data
    tokens: sortedTokens,
    allTokens: {
      newPairs,
      finalStretch,
      migrated,
    },
    activeCategory,
    sort,
    filters,
    searchQuery,
    isLoading,
    isRefreshing,
    error,
    lastUpdated,
    
    // Token counts
    counts: {
      newPairs: newPairs.length,
      finalStretch: finalStretch.length,
      migrated: migrated.length,
      filtered: sortedTokens.length,
    },
    
    // Actions
    setTokens: handleSetTokens,
    setCategory: handleSetCategory,
    toggleSort: handleToggleSort,
    setFilters: handleSetFilters,
    setSearch: handleSetSearch,
    handlePriceUpdates,
    getPriceDirection,
  };
}
