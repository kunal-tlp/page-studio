import { NextResponse } from "next/server";
import { Page } from "@/registries/sectionRegistry";
import { calculateSemVerBump, getNextVersion } from "@/lib/publish/semver";
import fs from "fs/promises";
import path from "path";

// Helper to simulate fetching latest release
async function getLatestRelease(slug: string): Promise<{ version: string; page: Page } | null> {
    const releasesDir = path.join(process.cwd(), "releases", slug);
    try {
        await fs.access(releasesDir);
        const files = await fs.readdir(releasesDir);
        if (files.length === 0) return null;

        // Sort versions (naive sort for filenames or use semver sort)
        // Filename format: v1.0.0.json
        const versions = files
            .filter(f => f.endsWith(".json"))
            .map(f => f.replace(".json", "").replace("v", ""));

        if (versions.length === 0) return null;

        // Use a semver sort
        // We need to import semver, but importing in API route might be tricky if not bundled? 
        // Next.js bundles it.
        const latestVersion = versions.sort((a, b) => {
            // basic semver sort
            const pa = a.split('.').map(Number);
            const pb = b.split('.').map(Number);
            for (let i = 0; i < 3; i++) {
                if (pa[i] > pb[i]) return -1;
                if (pb[i] > pa[i]) return 1;
            }
            return 0;
        })[0];

        const content = await fs.readFile(path.join(releasesDir, `v${latestVersion}.json`), "utf-8");
        return { version: latestVersion, page: JSON.parse(content) };

    } catch (error) {
        return null;
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const newPage = body.page as Page;
        if (!newPage || !newPage.slug) {
            return NextResponse.json({ error: "Invalid page data" }, { status: 400 });
        }

        const slug = newPage.slug;
        const latest = await getLatestRelease(slug);

        let nextVersion = "1.0.0";
        let diff: import("@/lib/publish/semver").DiffType = "none";

        if (latest) {
            diff = calculateSemVerBump(latest.page, newPage);
            if (diff === "none") {
                return NextResponse.json({ message: "No changes detected", version: latest.version });
            }
            nextVersion = getNextVersion(latest.version, diff);
        } else {
            // First publish
            diff = "major"; // Initial release
        }

        // Save release
        const releasesDir = path.join(process.cwd(), "releases", slug);
        await fs.mkdir(releasesDir, { recursive: true });
        await fs.writeFile(path.join(releasesDir, `v${nextVersion}.json`), JSON.stringify(newPage, null, 2));

        return NextResponse.json({
            message: "Published successfully",
            version: nextVersion,
            diff,
            previousVersion: latest?.version
        });

    } catch (error) {
        console.error("Publish error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
