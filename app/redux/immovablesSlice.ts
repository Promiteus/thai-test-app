import {createSlice} from "@reduxjs/toolkit";


export const immovablesSlice = createSlice({
    name: 'immovables',
    initialState: {
        currencies: [],
    },
    reducers: {
        setImmovables: (state, action) => {
           state.currencies = action.payload;
        },
    }
});

export const selectCurrencies = (state: any) => state.currencies;
export const {setImmovables} = immovablesSlice.actions;
export default immovablesSlice.reducer;