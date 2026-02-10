import { notFound } from "next/navigation";
import { getPage } from "@/lib/contentful/adapter";
import { StudioProvider } from "@/components/studio/StudioProvider";
import { StudioEntry } from "@/components/studio/StudioEntry";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function StudioPage({ params }: PageProps) {
    const { slug } = await params;
    const page = await getPage(slug);

    if (!page) {
        return notFound();
    }

    return (
        <StudioProvider>
            <StudioEntry initialPage={page} />
        </StudioProvider>
    );
}
