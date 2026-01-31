import { combineReducers, configureStore } from '@reduxjs/toolkit';
import immovablesSlice from './immovablesSlice';


const rootReducer = combineReducers({
   immovables: immovablesSlice,
});


const makeStore = () => configureStore({
    reducer: rootReducer,
});

