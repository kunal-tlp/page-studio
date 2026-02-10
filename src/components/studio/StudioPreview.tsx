"use client";

import { useAppSelector } from "@/store/hooks";
import { RenderPage } from "@/components/RenderPage";

export function StudioPreview() {
    const page = useAppSelector((state) => state.draft.page);

    if (!page) {
        return null;
    }

    return (
        <div className="min-h-full rounded-lg bg-white shadow-sm ring-1 ring-gray-200">
            <RenderPage page={page} />
        </div>
    );
}
