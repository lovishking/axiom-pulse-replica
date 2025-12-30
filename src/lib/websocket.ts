import type { Token, PriceUpdate } from "@/types";
import { simulatePriceUpdate } from "./mockData";
import { PRICE_UPDATE_INTERVAL } from "./constants";

/**
 * WebSocket mock service for simulating real-time price updates
 * In production, this would be replaced with actual WebSocket connection
 */

type PriceUpdateCallback = (updates: PriceUpdate[]) => void;
type ConnectionCallback = (connected: boolean) => void;

interface WebSocketMockOptions {
  updateInterval?: number;
  batchSize?: number;
  onPriceUpdate?: PriceUpdateCallback;
  onConnectionChange?: ConnectionCallback;
}

class WebSocketMock {
  private tokens: Token[] = [];
  private intervalId: NodeJS.Timeout | null = null;
  private isConnected = false;
  private updateInterval: number;
  private batchSize: number;
  private onPriceUpdate: PriceUpdateCallback | null = null;
  private onConnectionChange: ConnectionCallback | null = null;
  private updateIndex = 0;

  constructor(options: WebSocketMockOptions = {}) {
    this.updateInterval = options.updateInterval ?? PRICE_UPDATE_INTERVAL;
    this.batchSize = options.batchSize ?? 5;
    this.onPriceUpdate = options.onPriceUpdate ?? null;
    this.onConnectionChange = options.onConnectionChange ?? null;
  }

  /**
   * Set the tokens to simulate updates for
   */
  setTokens(tokens: Token[]): void {
    this.tokens = tokens;
    this.updateIndex = 0;
  }

  /**
   * Add tokens to the simulation pool
   */
  addTokens(tokens: Token[]): void {
    this.tokens = [...this.tokens, ...tokens];
  }

  /**
   * Set callback for price updates
   */
  setPriceUpdateCallback(callback: PriceUpdateCallback): void {
    this.onPriceUpdate = callback;
  }

  /**
   * Set callback for connection status changes
   */
  setConnectionCallback(callback: ConnectionCallback): void {
    this.onConnectionChange = callback;
  }

  /**
   * Connect and start simulating price updates
   */
  connect(): void {
    if (this.isConnected) return;

    // Simulate connection delay
    setTimeout(() => {
      this.isConnected = true;
      this.onConnectionChange?.(true);
      this.startUpdates();
    }, 500);
  }

  /**
   * Disconnect and stop simulating
   */
  disconnect(): void {
    if (!this.isConnected) return;

    this.stopUpdates();
    this.isConnected = false;
    this.onConnectionChange?.(false);
  }

  /**
   * Start the update interval
   */
  private startUpdates(): void {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      this.simulateUpdates();
    }, this.updateInterval);
  }

  /**
   * Stop the update interval
   */
  private stopUpdates(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Simulate a batch of price updates
   */
  private simulateUpdates(): void {
    if (this.tokens.length === 0 || !this.onPriceUpdate) return;

    const updates: PriceUpdate[] = [];
    
    // Select random tokens to update
    const tokensToUpdate = Math.min(this.batchSize, this.tokens.length);
    const selectedIndices = new Set<number>();
    
    while (selectedIndices.size < tokensToUpdate) {
      // Use round-robin with some randomness
      const baseIndex = (this.updateIndex + selectedIndices.size) % this.tokens.length;
      const randomOffset = Math.floor(Math.random() * 3);
      const index = (baseIndex + randomOffset) % this.tokens.length;
      selectedIndices.add(index);
    }
    
    this.updateIndex = (this.updateIndex + tokensToUpdate) % this.tokens.length;

    selectedIndices.forEach((index) => {
      const token = this.tokens[index];
      if (!token) return;

      const updatedData = simulatePriceUpdate(token);
      
      // Update internal token state
      Object.assign(token, updatedData);

      updates.push({
        tokenId: token.id,
        price: updatedData.price ?? token.price,
        priceChange24h: updatedData.priceChange24h ?? token.priceChange24h,
        volume24h: updatedData.volume24h ?? token.volume24h,
        marketCap: updatedData.marketCap ?? token.marketCap,
        timestamp: Date.now(),
      });
    });

    if (updates.length > 0) {
      this.onPriceUpdate(updates);
    }
  }

  /**
   * Get connection status
   */
  getConnectionStatus(): boolean {
    return this.isConnected;
  }

  /**
   * Force a specific token update (for testing)
   */
  forceUpdate(tokenId: string): void {
    const token = this.tokens.find((t) => t.id === tokenId);
    if (!token || !this.onPriceUpdate) return;

    const updatedData = simulatePriceUpdate(token);
    Object.assign(token, updatedData);

    this.onPriceUpdate([
      {
        tokenId: token.id,
        price: updatedData.price ?? token.price,
        priceChange24h: updatedData.priceChange24h ?? token.priceChange24h,
        volume24h: updatedData.volume24h ?? token.volume24h,
        marketCap: updatedData.marketCap ?? token.marketCap,
        timestamp: Date.now(),
      },
    ]);
  }
}

// Singleton instance
let wsInstance: WebSocketMock | null = null;

/**
 * Get or create the WebSocket mock instance
 */
export function getWebSocketMock(options?: WebSocketMockOptions): WebSocketMock {
  if (!wsInstance) {
    wsInstance = new WebSocketMock(options);
  }
  return wsInstance;
}

/**
 * Reset the WebSocket mock (for testing)
 */
export function resetWebSocketMock(): void {
  wsInstance?.disconnect();
  wsInstance = null;
}

export { WebSocketMock };
