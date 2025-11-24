import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SortKey =
  | "symbol"
  | "price"
  | "change24h"
  | "volume24h"
  | "liquidity"
  | "age";

interface SortState {
  key: SortKey;
  direction: "asc" | "desc";
}

const initialState: SortState = {
  key: "symbol",
  direction: "asc",
};

const sortSlice = createSlice({
  name: "sort",
  initialState,
  reducers: {
    setSort(state, action: PayloadAction<SortKey>) {
      if (state.key === action.payload) {
        // toggle direction
        state.direction = state.direction === "asc" ? "desc" : "asc";
      } else {
        // new column sort
        state.key = action.payload;
        state.direction = "asc";
      }
    },
  },
});

export const { setSort } = sortSlice.actions;
export default sortSlice.reducer;
