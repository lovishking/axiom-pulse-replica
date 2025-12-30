import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type {
  Token,
  TokenCategory,
  SortConfig,
  FilterConfig,
  PriceUpdate,
} from "@/types";

/**
 * Token state management with Redux Toolkit
 */

interface PriceHistory {
  tokenId: string;
  previousPrice: number;
  direction: "up" | "down" | "stable";
  timestamp: number;
}

interface TokenState {
  // Token data by category
  newPairs: Token[];
  finalStretch: Token[];
  migrated: Token[];
  
  // Current active category
  activeCategory: TokenCategory;
  
  // Sorting and filtering
  sort: SortConfig;
  filters: FilterConfig;
  searchQuery: string;
  
  // Loading states
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  
  // Price update tracking for animations
  priceHistory: Record<string, PriceHistory>;
  
  // Last update timestamp
  lastUpdated: number | null;
}

const initialState: TokenState = {
  newPairs: [],
  finalStretch: [],
  migrated: [],
  activeCategory: "new-pairs",
  sort: {
    column: "age",
    direction: "desc",
  },
  filters: {},
  searchQuery: "",
  isLoading: true,
  isRefreshing: false,
  error: null,
  priceHistory: {},
  lastUpdated: null,
};

export const tokenSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    // Set tokens for a specific category
    setTokens: (
      state,
      action: PayloadAction<{ category: TokenCategory; tokens: Token[] }>
    ) => {
      const { category, tokens } = action.payload;
      switch (category) {
        case "new-pairs":
          state.newPairs = tokens;
          break;
        case "final-stretch":
          state.finalStretch = tokens;
          break;
        case "migrated":
          state.migrated = tokens;
          break;
      }
      state.lastUpdated = Date.now();
      state.isLoading = false;
      state.error = null;
    },
    
    // Update a single token's price (for WebSocket updates)
    updateTokenPrice: (state, action: PayloadAction<PriceUpdate>) => {
      const { tokenId, price, priceChange24h, volume24h, marketCap } = action.payload;
      
      // Find and update token in all categories
      const categories: (keyof Pick<TokenState, "newPairs" | "finalStretch" | "migrated">)[] = [
        "newPairs",
        "finalStretch",
        "migrated",
      ];
      
      for (const category of categories) {
        const tokenIndex = state[category].findIndex((t) => t.id === tokenId);
        if (tokenIndex !== -1) {
          const currentToken = state[category][tokenIndex];
          if (currentToken) {
            const previousPrice = currentToken.price;
            
            // Track price direction for animations
            state.priceHistory[tokenId] = {
              tokenId,
              previousPrice,
              direction: price > previousPrice ? "up" : price < previousPrice ? "down" : "stable",
              timestamp: Date.now(),
            };
            
            // Update token data
            currentToken.price = price;
            currentToken.priceChange24h = priceChange24h;
            currentToken.volume24h = volume24h;
            currentToken.marketCap = marketCap;
          }
          break;
        }
      }
    },
    
    // Batch update prices (for bulk WebSocket updates)
    batchUpdatePrices: (state, action: PayloadAction<PriceUpdate[]>) => {
      const updates = action.payload;
      const categories: (keyof Pick<TokenState, "newPairs" | "finalStretch" | "migrated">)[] = [
        "newPairs",
        "finalStretch",
        "migrated",
      ];
      
      for (const update of updates) {
        for (const category of categories) {
          const token = state[category].find((t) => t.id === update.tokenId);
          if (token) {
            const previousPrice = token.price;
            state.priceHistory[update.tokenId] = {
              tokenId: update.tokenId,
              previousPrice,
              direction:
                update.price > previousPrice
                  ? "up"
                  : update.price < previousPrice
                  ? "down"
                  : "stable",
              timestamp: Date.now(),
            };
            token.price = update.price;
            token.priceChange24h = update.priceChange24h;
            token.volume24h = update.volume24h;
            token.marketCap = update.marketCap;
            break;
          }
        }
      }
    },
    
    // Clear old price history entries (cleanup)
    clearOldPriceHistory: (state) => {
      const now = Date.now();
      const maxAge = 1000; // 1 second
      
      Object.keys(state.priceHistory).forEach((key) => {
        const history = state.priceHistory[key];
        if (history && now - history.timestamp > maxAge) {
          delete state.priceHistory[key];
        }
      });
    },
    
    // Set active category
    setActiveCategory: (state, action: PayloadAction<TokenCategory>) => {
      state.activeCategory = action.payload;
    },
    
    // Set sort configuration
    setSort: (state, action: PayloadAction<SortConfig>) => {
      state.sort = action.payload;
    },
    
    // Toggle sort direction for a column
    toggleSort: (state, action: PayloadAction<SortConfig["column"]>) => {
      const column = action.payload;
      if (state.sort.column === column) {
        state.sort.direction = state.sort.direction === "asc" ? "desc" : "asc";
      } else {
        state.sort.column = column;
        state.sort.direction = "desc";
      }
    },
    
    // Set filters
    setFilters: (state, action: PayloadAction<FilterConfig>) => {
      state.filters = action.payload;
    },
    
    // Update specific filter
    updateFilter: (
      state,
      action: PayloadAction<{ key: keyof FilterConfig; value: FilterConfig[keyof FilterConfig] }>
    ) => {
      const { key, value } = action.payload;
      (state.filters as Record<string, unknown>)[key] = value;
    },
    
    // Clear all filters
    clearFilters: (state) => {
      state.filters = {};
    },
    
    // Set search query
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    
    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    // Set refreshing state
    setRefreshing: (state, action: PayloadAction<boolean>) => {
      state.isRefreshing = action.payload;
    },
    
    // Set error
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const {
  setTokens,
  updateTokenPrice,
  batchUpdatePrices,
  clearOldPriceHistory,
  setActiveCategory,
  setSort,
  toggleSort,
  setFilters,
  updateFilter,
  clearFilters,
  setSearchQuery,
  setLoading,
  setRefreshing,
  setError,
} = tokenSlice.actions;

export default tokenSlice.reducer;
