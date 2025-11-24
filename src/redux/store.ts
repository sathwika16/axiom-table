import { configureStore } from "@reduxjs/toolkit";
import websocketReducer from "./websocketSlice";
import uiReducer from "./uiSlice";
import sortReducer from "./sortSlice";

export const store = configureStore({
  reducer: {
    websocket: websocketReducer,
    ui: uiReducer,
    sort: sortReducer,   // ✅ FIX: added here
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

