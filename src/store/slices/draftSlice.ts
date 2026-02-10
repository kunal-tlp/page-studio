import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Page, Section } from "@/registries/sectionRegistry";

interface DraftState {
    page: Page | null;
    isDirty: boolean;
    lastSaved: string | null;
}

const initialState: DraftState = {
    page: null,
    isDirty: false,
    lastSaved: null,
};

export const draftSlice = createSlice({
    name: "draft",
    initialState,
    reducers: {
        setPage: (state, action: PayloadAction<Page>) => {
            state.page = action.payload;
            state.isDirty = false;
            state.lastSaved = new Date().toISOString();
        },
        addSection: (state, action: PayloadAction<{ section: Section; index?: number }>) => {
            if (!state.page) return;
            const { section, index } = action.payload;
            if (typeof index === "number") {
                state.page.sections.splice(index, 0, section);
            } else {
                state.page.sections.push(section);
            }
            state.isDirty = true;
        },
        removeSection: (state, action: PayloadAction<string>) => {
            if (!state.page) return;
            state.page.sections = state.page.sections.filter((s) => s.id !== action.payload);
            state.isDirty = true;
        },
        updateSectionProps: (state, action: PayloadAction<{ id: string; props: Record<string, unknown> }>) => {
            if (!state.page) return;
            const section = state.page.sections.find((s) => s.id === action.payload.id);
            if (section) {
                section.props = { ...section.props, ...action.payload.props };
                state.isDirty = true;
            }
        },
        reorderSections: (state, action: PayloadAction<Section[]>) => {
            if (!state.page) return;
            state.page.sections = action.payload;
            state.isDirty = true;
        }
    },
});

export const { setPage, addSection, removeSection, updateSectionProps, reorderSections } = draftSlice.actions;
export default draftSlice.reducer;
