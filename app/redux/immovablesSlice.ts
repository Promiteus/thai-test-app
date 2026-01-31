// store/immovablesSlice.ts
import { CURRENCIES, Currency } from "@/lib/currency";
import { BuilderParamsItem } from "@/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface ImmovablesState {
  immovables: BuilderParamsItem[];
  selectedCurency: Currency;
}

const initialState: ImmovablesState = {
  immovables: [],
  selectedCurency: CURRENCIES[0],
};

export const immovablesSlice = createSlice({
  name: 'immovables',
  initialState,
  reducers: {
    setImmovables: (state, action: PayloadAction<BuilderParamsItem[]>) => {
      state.immovables = action.payload;
    },
    setSelectedCurrency: (state, action: PayloadAction<Currency>) => {
      state.selectedCurency = action.payload;
    },
  },
});

// Селекторы
export const selectImmovables = (state: { immovables: ImmovablesState }) => 
  state.immovables;

export const { setImmovables, setSelectedCurrency } = immovablesSlice.actions;
export default immovablesSlice.reducer;