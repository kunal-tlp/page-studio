"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, Suspense } from "react";

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const role = searchParams.get("role");

    useEffect(() => {
        if (role) {
            // Set cookie client-side for demo purposes
            document.cookie = `role=${role}; path=/; max-age=3600`;
            if (role === "viewer") {
                router.push("/preview/demo-page");
            } else {
                router.push("/studio/demo-page");
            }
        }
    }, [role, router]);

    const loginAs = (r: string) => {
        document.cookie = `role=${r}; path=/; max-age=3600`;
        if (r === "viewer") {
            router.push("/preview/demo-page");
        } else {
            router.push("/studio/demo-page");
        }
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50">
            <h1 className="text-2xl font-bold">Login to Page Studio</h1>
            <p className="text-gray-600">Select a role to continue:</p>
            <div className="flex gap-4">
                <button
                    onClick={() => loginAs("viewer")}
                    className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                >
                    Login as Viewer
                </button>
                <button
                    onClick={() => loginAs("editor")}
                    className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
                >
                    Login as Editor
                </button>
                <button
                    onClick={() => loginAs("publisher")}
                    className="rounded bg-purple-500 px-4 py-2 text-white hover:bg-purple-600"
                >
                    Login as Publisher
                </button>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LoginForm />
        </Suspense>
    );
}
