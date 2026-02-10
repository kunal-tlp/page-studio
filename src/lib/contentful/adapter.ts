import { createContentfulClient } from "./client";
import { Page, Section } from "@/registries/sectionRegistry";
import { TypePageSkeleton, TypeSectionSkeleton } from "./types";
import { Entry, EntrySkeletonType } from "contentful";

interface GetPageOptions {
    preview?: boolean;
}

export async function getPage(slug: string, options: GetPageOptions = {}): Promise<Page | null> {
    const { preview = false } = options;
    const client = createContentfulClient(preview);

    try {
        const response = await (client as any).getEntries({
            content_type: "page",
            "fields.slug": slug,
            include: 2,
        });

        if (response.items.length === 0) {
            return null;
        }

        const pageEntry = response.items[0];
        return mapContentfulPageToPage(pageEntry);
    } catch (error) {
        console.error("Error fetching page from Contentful:", error);
        return null;
    }
}

function mapContentfulPageToPage(entry: Entry<TypePageSkeleton>): Page {
    const fields = entry.fields as TypePageSkeleton['fields'];

    return {
        pageId: entry.sys.id,
        slug: fields.slug,
        title: fields.title,
        sections: (fields.sections || []).map((s) => mapContentfulSectionToSection(s as Entry<TypeSectionSkeleton, undefined, string>)).filter((s): s is Section => s !== null),
    };
}

function mapContentfulSectionToSection(entry: Entry<TypeSectionSkeleton, undefined, string> | Entry<EntrySkeletonType, undefined, string>): Section | null {
    if (!entry || !entry.sys || !entry.sys.contentType) {
        return null;
    }

    const contentTypeId = entry.sys.contentType.sys.id;
    const id = entry.sys.id;
    const fields = entry.fields as any;

    switch (contentTypeId) {
        case "hero":
            return {
                id,
                type: "hero",
                props: {
                    headline: fields.title,
                    subheadline: fields.subtitle,
                    backgroundImage: fields.image?.fields?.file?.url,
                    ctaText: fields.ctaText,
                    ctaUrl: fields.ctaUrl,
                },
            };
        case "featureGrid":
            return {
                id,
                type: "featureGrid",
                props: {
                    title: fields.title,
                    subtitle: fields.subtitle,
                    features: (fields.features || []).map((f: any) => ({
                        title: f.fields.title,
                        description: f.fields.description,
                        icon: f.fields.icon
                    })),
                },
            };
        case "testimonial":
            return {
                id,
                type: "testimonial",
                props: {
                    quote: fields.quote,
                    authorArg: fields.author,
                    role: fields.role,
                    avatar: fields.avatar?.fields?.file?.url,
                },
            };
        case "cta":
            return {
                id,
                type: "cta",
                props: {
                    heading: fields.heading,
                    subheading: fields.subheading,
                    primaryCtaText: fields.primaryCtaText,
                    primaryCtaUrl: fields.primaryCtaUrl,
                    secondaryCtaText: fields.secondaryCtaText,
                    secondaryCtaUrl: fields.secondaryCtaUrl,
                }
            };
        default:
            return null;
    }
}
