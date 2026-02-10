export interface CTAProps {
    heading: string;
    subheading?: string;
    primaryCtaText: string;
    primaryCtaUrl: string;
    secondaryCtaText?: string;
    secondaryCtaUrl?: string;
}

export function CTA({ heading, subheading, primaryCtaText, primaryCtaUrl, secondaryCtaText, secondaryCtaUrl }: CTAProps) {
    return (
        <section className="bg-indigo-700 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                        {heading}
                    </h2>
                    {subheading && (
                        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-200">
                            {subheading}
                        </p>
                    )}
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <a
                            href={primaryCtaUrl}
                            className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            {primaryCtaText}
                        </a>
                        {secondaryCtaText && secondaryCtaUrl && (
                            <a href={secondaryCtaUrl} className="text-sm font-semibold leading-6 text-white">
                                {secondaryCtaText} <span aria-hidden="true">→</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
