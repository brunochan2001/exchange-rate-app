import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ExchangeRateData } from "../../types/exchangeRate";

interface ExchangeRateState {
  data: ExchangeRateData | null;
  loading: boolean;
}

const initialState: ExchangeRateState = {
  data: null,
  loading: true,
};

const exchangeRateSlice = createSlice({
  name: "exchangeRate",
  initialState,
  reducers: {
    setExchangeRateData: (state, action: PayloadAction<ExchangeRateData>) => {
      state.data = action.payload;
      state.loading = false;
    },
    setExchangeRateLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setExchangeRateData, setExchangeRateLoading } =
  exchangeRateSlice.actions;

export default exchangeRateSlice.reducer;
