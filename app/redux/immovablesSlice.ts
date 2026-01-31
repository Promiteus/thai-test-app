// store/immovablesSlice.ts
import { BuilderParamsItem } from "@/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface ImmovablesState {
  immovables: BuilderParamsItem[];
}

const initialState: ImmovablesState = {
  immovables: [],
};

export const immovablesSlice = createSlice({
  name: 'immovables',
  initialState,
  reducers: {
    setImmovables: (state, action: PayloadAction<BuilderParamsItem[]>) => {
      state.immovables = action.payload;
    },
  },
});

// Селекторы
export const selectImmovables = (state: { immovables: ImmovablesState }) => 
  state.immovables.immovables;

export const { setImmovables } = immovablesSlice.actions;
export default immovablesSlice.reducer;