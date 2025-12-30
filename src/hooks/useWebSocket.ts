import { useEffect, useRef, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { batchUpdatePrices } from "@/store/slices/tokenSlice";
import { setWsConnected } from "@/store/slices/uiSlice";
import { getWebSocketMock } from "@/lib/websocket";
import type { Token, PriceUpdate } from "@/types";

/**
 * Custom hook for managing WebSocket connection and real-time price updates
 */
export function useWebSocket() {
  const dispatch = useAppDispatch();
  const isConnected = useAppSelector((state) => state.ui.wsConnected);
  const wsRef = useRef(getWebSocketMock());

  // Handle incoming price updates
  const handlePriceUpdate = useCallback(
    (updates: PriceUpdate[]) => {
      dispatch(batchUpdatePrices(updates));
    },
    [dispatch]
  );

  // Handle connection status changes
  const handleConnectionChange = useCallback(
    (connected: boolean) => {
      dispatch(setWsConnected(connected));
    },
    [dispatch]
  );

  // Initialize WebSocket connection
  useEffect(() => {
    const ws = wsRef.current;
    ws.setPriceUpdateCallback(handlePriceUpdate);
    ws.setConnectionCallback(handleConnectionChange);
    ws.connect();

    return () => {
      ws.disconnect();
    };
  }, [handlePriceUpdate, handleConnectionChange]);

  // Update tokens in WebSocket when they change
  const setTokens = useCallback((tokens: Token[]) => {
    wsRef.current.setTokens(tokens);
  }, []);

  // Add more tokens to the simulation
  const addTokens = useCallback((tokens: Token[]) => {
    wsRef.current.addTokens(tokens);
  }, []);

  // Manually trigger an update for a specific token
  const forceUpdate = useCallback((tokenId: string) => {
    wsRef.current.forceUpdate(tokenId);
  }, []);

  // Reconnect
  const reconnect = useCallback(() => {
    wsRef.current.disconnect();
    wsRef.current.connect();
  }, []);

  return {
    isConnected,
    setTokens,
    addTokens,
    forceUpdate,
    reconnect,
  };
}
