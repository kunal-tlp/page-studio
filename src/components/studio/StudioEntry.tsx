"use client";

import { useEffect } from "react";
import { Page } from "@/registries/sectionRegistry";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setPage } from "@/store/slices/draftSlice";
import { Sidebar } from "./Sidebar";
import { StudioPreview } from "./StudioPreview";

export function StudioEntry({ initialPage }: { initialPage: Page }) {
    const dispatch = useAppDispatch();
    const page = useAppSelector((state) => state.draft.page);

    useEffect(() => {
        if (initialPage) {
            dispatch(setPage(initialPage));
        }
    }, [initialPage, dispatch]);

    if (!page) {
        return <div className="flex h-screen items-center justify-center">Loading Studio...</div>;
    }

    return (
        <div className="flex h-screen w-full flex-col overflow-hidden bg-gray-100 md:flex-row">
            <Sidebar />
            <div className="flex-1 overflow-auto p-4 md:p-8">
                <StudioPreview />
            </div>
        </div>
    );
}
