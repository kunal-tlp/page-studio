"use client";

import { useAppSelector } from "@/store/hooks";
import { useState } from "react";
import { Loader2, UploadCloud } from "lucide-react";

export function PublishButton() {
    const page = useAppSelector((state) => state.draft.page);
    const isDirty = useAppSelector((state) => state.draft.isDirty);
    const [loading, setLoading] = useState(false);
    const [role, setRole] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    useState(() => {
        const match = document.cookie.match(new RegExp('(^| )role=([^;]+)'));
        if (match) setRole(match[2]);
    });

    const isEditor = role === 'editor';

    const handlePublish = async () => {
        if (!page || isEditor) return;
        setLoading(true);
        setMessage(null);

        try {
            const res = await fetch("/api/publish", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ page }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to publish");

            setMessage(`Published v${data.version} (${data.diff})`);
        } catch (error: any) {
            setMessage(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-2">
            <button
                onClick={handlePublish}
                disabled={loading || isEditor}
                title={isEditor ? "Editors cannot publish. Please contact a publisher." : "Publish changes"}
                className={`flex w-full items-center justify-center gap-2 rounded px-4 py-2 text-white disabled:opacity-50 ${isEditor ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"}`}
            >
                {loading ? <Loader2 className="animate-spin" size={16} /> : <UploadCloud size={16} />}
                {isEditor ? "Publish (Restricted)" : "Publish"}
            </button>
            {message && <p className="text-center text-xs text-gray-600">{message}</p>}
        </div>
    );
}
