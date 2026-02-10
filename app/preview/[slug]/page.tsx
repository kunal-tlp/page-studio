import { notFound } from "next/navigation";
import { RenderPage } from "@/components/RenderPage";
import { getPage } from "@/lib/contentful/adapter";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function PreviewPage({ params }: PageProps) {
    const { slug } = await params;
    const page = await getPage(slug);

    if (!page) {
        return notFound();
    }

    return <RenderPage page={page} />;
}
