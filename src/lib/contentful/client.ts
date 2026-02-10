import { createClient } from "contentful";

export const createContentfulClient = (preview: boolean = false) => {
    const space = process.env.CONTENTFUL_SPACE_ID || "";
    const accessToken = preview
        ? process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN || ""
        : process.env.CONTENTFUL_ACCESS_TOKEN || "";

    if (!space || !accessToken) {
        return {
            getEntries: async () => ({
                items: [
                    {
                        sys: { id: "1", contentType: { sys: { id: "page" } } },
                        fields: {
                            slug: "demo-page",
                            title: "Demo Page",
                            sections: [
                                {
                                    sys: { id: "hero-1", contentType: { sys: { id: "hero" } } },
                                    fields: {
                                        title: "Welcome to Page Studio (Mock)",
                                        subtitle: "Build high-quality landing pages with ease.",
                                        ctaText: "Get Started",
                                        ctaUrl: "/signup",
                                        image: { fields: { file: { url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2070&q=80" } } }
                                    }
                                },
                                {
                                    sys: { id: "cta-1", contentType: { sys: { id: "cta" } } },
                                    fields: {
                                        heading: "Ready to launch?",
                                        primaryCtaText: "Sign up",
                                        primaryCtaUrl: "/signup",
                                    }
                                }
                            ]
                        }
                    }
                ]
            })
        } as any;
    }

    return createClient({
        space,
        accessToken,
        host: preview ? "preview.contentful.com" : "cdn.contentful.com",
    });
};
