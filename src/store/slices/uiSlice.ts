import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UIState {
    selectedSectionId: string | null;
    isSidebarOpen: boolean;
    previewMode: "desktop" | "mobile" | "tablet";
}

const initialState: UIState = {
    selectedSectionId: null,
    isSidebarOpen: true,
    previewMode: "desktop",
};

export const uiSlice = createSlice({
    name: "ui",
    initialState,
    reducers: {
        selectSection: (state, action: PayloadAction<string | null>) => {
            state.selectedSectionId = action.payload;
            if (action.payload) {
                state.isSidebarOpen = true;
            }
        },
        toggleSidebar: (state) => {
            state.isSidebarOpen = !state.isSidebarOpen;
        },
        setPreviewMode: (state, action: PayloadAction<"desktop" | "mobile" | "tablet">) => {
            state.previewMode = action.payload;
        },
    },
});

export const { selectSection, toggleSidebar, setPreviewMode } = uiSlice.actions;
export default uiSlice.reducer;
