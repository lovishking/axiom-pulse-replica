import type { TokenCategory, SortColumn } from "@/types";

/**
 * Application-wide constants
 */

// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";
export const WS_URL = process.env.NEXT_PUBLIC_WS_URL ?? "wss://api.axiom.trade/ws";

// Polling and refresh intervals (in milliseconds)
export const PRICE_UPDATE_INTERVAL = 2000;
export const TABLE_REFRESH_INTERVAL = 30000;
export const STALE_TIME = 10000;

// Pagination
export const DEFAULT_PAGE_SIZE = 50;
export const MAX_PAGE_SIZE = 100;

// Animation durations (in milliseconds)
export const PRICE_FLASH_DURATION = 600;
export const TRANSITION_DURATION = 200;

// Token categories configuration
export const TOKEN_CATEGORIES: {
  id: TokenCategory;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    id: "new-pairs",
    label: "New Pairs",
    description: "Recently created token pairs",
    icon: "🆕",
  },
  {
    id: "final-stretch",
    label: "Final Stretch",
    description: "Tokens nearing bonding curve completion",
    icon: "🏁",
  },
  {
    id: "migrated",
    label: "Migrated",
    description: "Tokens that have migrated to DEX",
    icon: "✅",
  },
];

// Table column definitions
export const TABLE_COLUMNS: {
  id: SortColumn;
  label: string;
  shortLabel?: string;
  sortable: boolean;
  width: string;
  minWidth: string;
  align: "left" | "center" | "right";
  hideOnMobile?: boolean;
}[] = [
  {
    id: "name",
    label: "Token",
    sortable: true,
    width: "minmax(200px, 1fr)",
    minWidth: "200px",
    align: "left",
  },
  {
    id: "price",
    label: "Price",
    sortable: true,
    width: "120px",
    minWidth: "100px",
    align: "right",
  },
  {
    id: "priceChange",
    label: "24h %",
    shortLabel: "%",
    sortable: true,
    width: "100px",
    minWidth: "80px",
    align: "right",
  },
  {
    id: "marketCap",
    label: "Market Cap",
    shortLabel: "MCap",
    sortable: true,
    width: "120px",
    minWidth: "100px",
    align: "right",
  },
  {
    id: "volume",
    label: "Volume 24h",
    shortLabel: "Vol",
    sortable: true,
    width: "120px",
    minWidth: "100px",
    align: "right",
    hideOnMobile: true,
  },
  {
    id: "liquidity",
    label: "Liquidity",
    shortLabel: "Liq",
    sortable: true,
    width: "120px",
    minWidth: "100px",
    align: "right",
    hideOnMobile: true,
  },
  {
    id: "holders",
    label: "Holders",
    sortable: true,
    width: "100px",
    minWidth: "80px",
    align: "right",
    hideOnMobile: true,
  },
  {
    id: "age",
    label: "Age",
    sortable: true,
    width: "80px",
    minWidth: "70px",
    align: "right",
  },
  {
    id: "progress",
    label: "Progress",
    sortable: true,
    width: "100px",
    minWidth: "80px",
    align: "right",
    hideOnMobile: true,
  },
];

// Price formatting thresholds
export const PRICE_THRESHOLDS = {
  MICRO: 0.000001,
  SMALL: 0.01,
  MEDIUM: 1,
  LARGE: 1000,
};

// Market cap thresholds for filtering
export const MARKET_CAP_FILTERS = [
  { label: "All", value: 0 },
  { label: ">$10K", value: 10000 },
  { label: ">$50K", value: 50000 },
  { label: ">$100K", value: 100000 },
  { label: ">$500K", value: 500000 },
  { label: ">$1M", value: 1000000 },
];

// Color classes for price changes
export const PRICE_COLORS = {
  positive: "text-accent-green",
  negative: "text-accent-red",
  neutral: "text-text-secondary",
};

// Breakpoints matching Tailwind config
export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
  "3xl": 1920,
};

// Error messages
export const ERROR_MESSAGES = {
  FETCH_FAILED: "Failed to fetch tokens. Please try again.",
  CONNECTION_LOST: "Connection lost. Reconnecting...",
  INVALID_DATA: "Invalid data received from server.",
  RATE_LIMITED: "Too many requests. Please wait a moment.",
};

// Skeleton counts for loading states
export const SKELETON_COUNTS = {
  TABLE_ROWS: 10,
  CARDS: 6,
};
