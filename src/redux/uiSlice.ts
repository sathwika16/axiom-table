import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token, TokenCategory } from "@/lib/types";

interface UIState {
  activeTab: TokenCategory;
  modalTokenId: string | null;
  allTokens: Token[];
}

const initialState: UIState = {
  activeTab: "new",
  modalTokenId: null,
  allTokens: [],
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTab(state, action: PayloadAction<TokenCategory>) {
      state.activeTab = action.payload;
    },
    openModal(state, action: PayloadAction<string>) {
      state.modalTokenId = action.payload;
    },
    closeModal(state) {
      state.modalTokenId = null;
    },
    setAllTokens(state, action: PayloadAction<Token[]>) {
      state.allTokens = action.payload;
    },
  },
});

export const { setTab, openModal, closeModal, setAllTokens } = uiSlice.actions;
export default uiSlice.reducer;