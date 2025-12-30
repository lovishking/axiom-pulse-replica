import { configureStore } from "@reduxjs/toolkit";
import { tokenSlice } from "./slices/tokenSlice";
import { uiSlice } from "./slices/uiSlice";

/**
 * Redux store configuration with RTK
 */
export const store = configureStore({
  reducer: {
    tokens: tokenSlice.reducer,
    ui: uiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore non-serializable values in specific paths if needed
        ignoredActions: ["persist/PERSIST"],
      },
    }),
  devTools: process.env.NODE_ENV !== "production",
});

// Infer types from store
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
