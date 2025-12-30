import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Token, MainTab } from "@/types";

/**
 * UI state management with Redux Toolkit
 */

interface ModalState {
  isOpen: boolean;
  token: Token | null;
}

interface UIState {
  // Main navigation tab
  activeMainTab: MainTab;
  
  // Modal states
  tokenDetailModal: ModalState;
  
  // Sidebar collapsed state
  sidebarCollapsed: boolean;
  
  // Mobile menu open state
  mobileMenuOpen: boolean;
  
  // Currently hovered token row
  hoveredTokenId: string | null;
  
  // Selected tokens (for bulk actions)
  selectedTokenIds: string[];
  
  // View mode
  viewMode: "table" | "cards";
  
  // Table density
  tableDensity: "compact" | "normal" | "comfortable";
  
  // Connection status
  wsConnected: boolean;
  
  // Theme (for future use)
  theme: "dark" | "light";
}

const initialState: UIState = {
  activeMainTab: "discover",
  tokenDetailModal: {
    isOpen: false,
    token: null,
  },
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  hoveredTokenId: null,
  selectedTokenIds: [],
  viewMode: "table",
  tableDensity: "normal",
  wsConnected: false,
  theme: "dark",
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // Main navigation tab
    setActiveMainTab: (state, action: PayloadAction<MainTab>) => {
      state.activeMainTab = action.payload;
    },
    
    // Token detail modal
    openTokenModal: (state, action: PayloadAction<Token>) => {
      state.tokenDetailModal = {
        isOpen: true,
        token: action.payload,
      };
    },
    
    closeTokenModal: (state) => {
      state.tokenDetailModal = {
        isOpen: false,
        token: null,
      };
    },
    
    // Sidebar
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
    
    // Mobile menu
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    
    setMobileMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.mobileMenuOpen = action.payload;
    },
    
    // Hover state
    setHoveredToken: (state, action: PayloadAction<string | null>) => {
      state.hoveredTokenId = action.payload;
    },
    
    // Selection
    toggleTokenSelection: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const index = state.selectedTokenIds.indexOf(id);
      if (index === -1) {
        state.selectedTokenIds.push(id);
      } else {
        state.selectedTokenIds.splice(index, 1);
      }
    },
    
    selectAllTokens: (state, action: PayloadAction<string[]>) => {
      state.selectedTokenIds = action.payload;
    },
    
    clearTokenSelection: (state) => {
      state.selectedTokenIds = [];
    },
    
    // View mode
    setViewMode: (state, action: PayloadAction<"table" | "cards">) => {
      state.viewMode = action.payload;
    },
    
    // Table density
    setTableDensity: (
      state,
      action: PayloadAction<"compact" | "normal" | "comfortable">
    ) => {
      state.tableDensity = action.payload;
    },
    
    // WebSocket connection status
    setWsConnected: (state, action: PayloadAction<boolean>) => {
      state.wsConnected = action.payload;
    },
    
    // Theme
    setTheme: (state, action: PayloadAction<"dark" | "light">) => {
      state.theme = action.payload;
    },
  },
});

export const {
  setActiveMainTab,
  openTokenModal,
  closeTokenModal,
  toggleSidebar,
  setSidebarCollapsed,
  toggleMobileMenu,
  setMobileMenuOpen,
  setHoveredToken,
  toggleTokenSelection,
  selectAllTokens,
  clearTokenSelection,
  setViewMode,
  setTableDensity,
  setWsConnected,
  setTheme,
} = uiSlice.actions;

export default uiSlice.reducer;
