import { configureStore } from "@reduxjs/toolkit";
import draftReducer from "./slices/draftSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
    reducer: {
        draft: draftReducer,
        ui: uiReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
