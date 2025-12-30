"use client";

import React, { useEffect, useCallback } from "react";
import { useTokens, useWebSocket } from "@/hooks";
import { useAppSelector } from "@/store/hooks";
import { Header, CategoryTabs, Toolbar } from "@/components/layout";
import { TokenTable, TokenDetailModal } from "@/components/token";
import { ErrorFallback } from "@/components/common";
import { generateAllMockTokens } from "@/lib/mockData";
import type { TokenCategory } from "@/types";

/**
 * Main Pulse page component
 * Displays the token discovery table with real-time updates
 */
export default function PulsePage() {
  const {
    tokens,
    activeCategory,
    searchQuery,
    isLoading,
    error,
    counts,
    lastUpdated,
    setTokens,
    setSearch,
  } = useTokens();

  const { setTokens: setWsTokens, isConnected } = useWebSocket();
  
  // Get active main tab
  const activeMainTab = useAppSelector((state) => state.ui.activeMainTab);

  // Initialize with mock data on mount
  useEffect(() => {
    const initializeData = async () => {
      // Simulate loading delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // Generate mock tokens
      const mockData = generateAllMockTokens(50);
      
      // Set tokens for each category
      (Object.entries(mockData) as [TokenCategory, typeof mockData["new-pairs"]][]).forEach(
        ([category, categoryTokens]) => {
          setTokens(category, categoryTokens);
        }
      );
      
      // Initialize WebSocket with all tokens
      const allMockTokens = [
        ...mockData["new-pairs"],
        ...mockData["final-stretch"],
        ...mockData["migrated"],
      ];
      setWsTokens(allMockTokens);
    };

    initializeData();
  }, [setTokens, setWsTokens]);

  // Handle search changes with debounce
  const handleSearchChange = useCallback(
    (query: string) => {
      setSearch(query);
    },
    [setSearch]
  );

  // Determine if progress column should be shown
  const showProgress = activeCategory !== "migrated";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 px-4 lg:px-6 py-6">
        <div className="max-w-[1920px] mx-auto space-y-6">
          {/* Content based on active main tab */}
          {activeMainTab === "discover" && (
            <>
              {/* Page Title */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-text-primary">
                    Discover
                  </h1>
                  <p className="text-sm text-text-secondary mt-1">
                    Real-time token discovery and tracking
                  </p>
                </div>
                
                {/* Connection indicator for mobile */}
                <div className="sm:hidden">
                  <span
                    className={`inline-flex items-center gap-2 text-xs ${
                      isConnected ? "text-accent-green" : "text-accent-yellow"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isConnected ? "bg-accent-green" : "bg-accent-yellow animate-pulse"
                      }`}
                    />
                    {isConnected ? "Live" : "Connecting..."}
                  </span>
                </div>
              </div>

              {/* Category Tabs */}
              <CategoryTabs />

              {/* Toolbar */}
              <Toolbar
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                totalCount={activeCategory === "new-pairs" ? counts.newPairs : 
                            activeCategory === "final-stretch" ? counts.finalStretch : 
                            counts.migrated}
                filteredCount={tokens.length}
              />

              {/* Error State */}
              {error && (
                <ErrorFallback
                  error={error}
                  onRetry={() => window.location.reload()}
                  className="bg-background-card rounded-lg border border-border"
                />
              )}

              {/* Token Table */}
              {!error && (
                <TokenTable
                  tokens={tokens}
                  isLoading={isLoading}
                  showProgress={showProgress}
                />
              )}

              {/* Footer Info */}
              <div className="flex items-center justify-between text-xs text-text-muted px-2">
                <span>
                  {lastUpdated && (
                    <>Last updated: {new Date(lastUpdated).toLocaleTimeString()}</>
                  )}
                </span>
                <span>
                  Data updates every 2 seconds • {tokens.length} tokens displayed
                </span>
              </div>
            </>
          )}

          {activeMainTab === "trackers" && (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
              <div className="w-16 h-16 mb-4 rounded-full bg-background-tertiary flex items-center justify-center">
                <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-text-primary mb-2">Trackers</h2>
              <p className="text-text-secondary max-w-md">
                Track your favorite tokens and wallets. Get notified when prices change or wallets make moves.
              </p>
              <p className="text-sm text-text-muted mt-4">Coming soon...</p>
            </div>
          )}

          {activeMainTab === "perpetuals" && (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
              <div className="w-16 h-16 mb-4 rounded-full bg-background-tertiary flex items-center justify-center">
                <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-text-primary mb-2">Perpetuals</h2>
              <p className="text-text-secondary max-w-md">
                Trade perpetual futures with up to 100x leverage on your favorite tokens.
              </p>
              <p className="text-sm text-text-muted mt-4">Coming soon...</p>
            </div>
          )}
        </div>
      </main>

      {/* Token Detail Modal */}
      <TokenDetailModal />
    </div>
  );
}
