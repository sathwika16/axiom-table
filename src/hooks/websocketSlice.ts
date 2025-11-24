import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PriceUpdate } from "@/lib/types";

interface WSState {
  prices: Record<string, PriceUpdate>;
}

const initialState: WSState = {
  prices: {},
};

const websocketSlice = createSlice({
  name: "websocket",
  initialState,
  reducers: {
    updatePrice(state, action: PayloadAction<PriceUpdate>) {
      const data = action.payload;
      state.prices[data.id] = data;
    },
  },
});

export const { updatePrice } = websocketSlice.actions;
export default websocketSlice.reducer;
