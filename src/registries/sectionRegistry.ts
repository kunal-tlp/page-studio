import { z } from "zod";
import { Hero } from "@/components/sections/Hero";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { Testimonial } from "@/components/sections/Testimonial";
import { CTA } from "@/components/sections/CTA";

export const HeroSchema = z.object({
    headline: z.string().min(1, "Headline is required"),
    subheadline: z.string().optional(),
    backgroundImage: z.string().optional(),
    ctaText: z.string().optional(),
    ctaUrl: z.string().optional(),
});

export const FeatureItemSchema = z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    icon: z.string().optional(),
});

export const FeatureGridSchema = z.object({
    title: z.string().min(1),
    subtitle: z.string().optional(),
    features: z.array(FeatureItemSchema),
});

export const TestimonialSchema = z.object({
    quote: z.string().min(1),
    authorArg: z.string().min(1),
    role: z.string().optional(),
    avatar: z.string().optional(),
});

export const CTASchema = z.object({
    heading: z.string().min(1),
    subheading: z.string().optional(),
    primaryCtaText: z.string().min(1),
    primaryCtaUrl: z.string(),
    secondaryCtaText: z.string().optional(),
    secondaryCtaUrl: z.string().optional(),
});

export const sectionSchemas = {
    hero: HeroSchema,
    featureGrid: FeatureGridSchema,
    testimonial: TestimonialSchema,
    cta: CTASchema,
};

export type SectionType = keyof typeof sectionSchemas;

export const sectionComponents: Record<SectionType, React.ComponentType<any>> = {
    hero: Hero,
    featureGrid: FeatureGrid,
    testimonial: Testimonial,
    cta: CTA,
};

export const SectionSchema = z.object({
    id: z.string(),
    type: z.enum(["hero", "featureGrid", "testimonial", "cta"]),
    props: z.record(z.string(), z.unknown()),
});

export const PageSchema = z.object({
    pageId: z.string(),
    slug: z.string(),
    title: z.string(),
    sections: z.array(SectionSchema),
});

export type Section = z.infer<typeof SectionSchema>;
export type Page = z.infer<typeof PageSchema>;

export function validateSectionProps(type: SectionType, props: unknown) {
    const schema = sectionSchemas[type];
    if (!schema) {
        return { success: false, error: "Unknown section type" };
    }
    return schema.safeParse(props);
}
