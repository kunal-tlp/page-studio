import { Entry, EntrySkeletonType } from "contentful";

export interface TypeHeroSkeleton extends EntrySkeletonType {
    contentTypeId: "hero";
    fields: {
        title: string;
        subtitle?: string;
        image?: { fields: { file: { url: string } } };
        ctaText?: string;
        ctaUrl?: string;
    };
}

export interface TypeFeatureGridSkeleton extends EntrySkeletonType {
    contentTypeId: "featureGrid";
    fields: {
        internalName?: string;
        title: string;
        subtitle?: string;
        features: Array<Entry<TypeFeatureItemSkeleton>>;
    };
}

export interface TypeFeatureItemSkeleton extends EntrySkeletonType {
    contentTypeId: "featureItem";
    fields: {
        title: string;
        description: string;
        icon?: string;
    };
}

export interface TypeTestimonialSkeleton extends EntrySkeletonType {
    contentTypeId: "testimonial";
    fields: {
        quote: string;
        author: string;
        role?: string;
        avatar?: { fields: { file: { url: string } } };
    };
}

export interface TypeCtaSkeleton extends EntrySkeletonType {
    contentTypeId: "cta";
    fields: {
        heading: string;
        subheading?: string;
        primaryCtaText: string;
        primaryCtaUrl: string;
        secondaryCtaText?: string;
        secondaryCtaUrl?: string;
    };
}

export interface TypeSectionSkeleton extends EntrySkeletonType {
    contentTypeId: "hero" | "featureGrid" | "testimonial" | "cta";
    fields: Record<string, unknown>;
}

export interface TypePageSkeleton extends EntrySkeletonType {
    contentTypeId: "page";
    fields: {
        title: string;
        slug: string;
        sections: Array<Entry<TypeSectionSkeleton>>;
    };
}
