import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface PriceUpdate {
  id: string;
  price: number;
  change24h: number;
  volume24h?: number;
  liquidity?: number;
  age?: string;
  timestamp?: number;
}

interface PriceState {
  prices: Record<string, PriceUpdate>;
}

const initialState: PriceState = {
  prices: {},
};

export const websocketSlice = createSlice({
  name: "websocket",
  initialState,
  reducers: {
    // Sets all tokens on first WebSocket message
    setAllTokens(state, action: PayloadAction<PriceUpdate[]>) {
      action.payload.forEach((t) => {
        state.prices[t.id] = t;
      });
    },

    // Updates prices continuously
    updatePrices(state, action: PayloadAction<PriceUpdate[]>) {
      action.payload.forEach((t) => {
        state.prices[t.id] = {
          ...state.prices[t.id],
          ...t,
        };
      });
    },
  },
});

export const { setAllTokens, updatePrices } = websocketSlice.actions;
export default websocketSlice.reducer;

