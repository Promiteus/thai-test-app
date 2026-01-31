// store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import immovablesReducer from './immovablesSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      immovables: immovablesReducer,
    },
    devTools: process.env.NODE_ENV !== 'production',
  });
};

// Типы
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];