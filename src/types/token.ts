/**
 * Token Types and Interfaces for the Trading Table
 */

// Main navigation tabs
export type MainTab = "discover" | "trackers" | "perpetuals";

// Token category types
export type TokenCategory = "new-pairs" | "final-stretch" | "migrated";

// Sort direction
export type SortDirection = "asc" | "desc";

// Column identifiers for sorting
export type SortColumn =
  | "name"
  | "price"
  | "priceChange"
  | "marketCap"
  | "volume"
  | "liquidity"
  | "holders"
  | "age"
  | "progress";

// Base token interface
export interface Token {
  id: string;
  address: string;
  name: string;
  symbol: string;
  logo: string;
  price: number;
  priceChange24h: number;
  priceChange1h: number;
  priceChange5m: number;
  marketCap: number;
  volume24h: number;
  liquidity: number;
  holders: number;
  createdAt: number;
  category: TokenCategory;
  progress?: number; // For bonding curve progress (0-100)
  devWallet?: string;
  devHolding?: number; // Percentage
  topHolders?: TokenHolder[];
  socials?: TokenSocials;
  isVerified?: boolean;
  isHoneypot?: boolean;
  isMintable?: boolean;
  isFreezable?: boolean;
  taxBuy?: number;
  taxSell?: number;
}

// Token holder information
export interface TokenHolder {
  address: string;
  percentage: number;
  isContract?: boolean;
  label?: string;
}

// Social links for a token
export interface TokenSocials {
  website?: string;
  twitter?: string;
  telegram?: string;
  discord?: string;
}

// Price update from WebSocket
export interface PriceUpdate {
  tokenId: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  timestamp: number;
}

// Sort configuration
export interface SortConfig {
  column: SortColumn;
  direction: SortDirection;
}

// Filter configuration
export interface FilterConfig {
  minMarketCap?: number;
  maxMarketCap?: number;
  minVolume?: number;
  minLiquidity?: number;
  minHolders?: number;
  showVerifiedOnly?: boolean;
  hideHoneypots?: boolean;
  hideMintable?: boolean;
}

// Table state
export interface TableState {
  category: TokenCategory;
  sort: SortConfig;
  filters: FilterConfig;
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
}

// API response types
export interface TokensResponse {
  tokens: Token[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Component prop types
export interface TokenRowProps {
  token: Token;
  index: number;
  isHovered?: boolean;
  onHover?: (id: string | null) => void;
  onClick?: (token: Token) => void;
}

export interface PriceDisplayProps {
  value: number;
  previousValue?: number;
  showSign?: boolean;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export interface PercentageChangeProps {
  value: number;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
}

// Loading states
export type LoadingState = "idle" | "loading" | "success" | "error";

// Redux action payload types
export interface UpdateTokenPayload {
  tokenId: string;
  updates: Partial<Token>;
}

export interface SetTokensPayload {
  category: TokenCategory;
  tokens: Token[];
}

export interface PriceUpdatePayload {
  tokenId: string;
  price: number;
  previousPrice: number;
}
