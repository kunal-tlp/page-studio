import { cn } from "@/lib/utils";

export interface HeroProps {
    headline: string;
    subheadline?: string;
    backgroundImage?: string;
    ctaText?: string;
    ctaUrl?: string;
}

export function Hero({ headline, subheadline, backgroundImage, ctaText, ctaUrl }: HeroProps) {
    return (
        <section className="relative flex min-h-[60vh] flex-col items-center justify-center bg-gray-900 text-center text-white py-20 px-6 overflow-hidden">
            {backgroundImage && (
                <div className="absolute inset-0 z-0">
                    <img src={backgroundImage} alt="Hero background" className="h-full w-full object-cover opacity-30" />
                </div>
            )}
            <div className="relative z-10 max-w-4xl space-y-6">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-balance">
                    {headline}
                </h1>
                {subheadline && (
                    <p className="mx-auto max-w-2xl text-lg text-gray-300 sm:text-xl text-pretty">
                        {subheadline}
                    </p>
                )}
                {ctaText && ctaUrl && (
                    <div className="mt-8">
                        <a
                            href={ctaUrl}
                            className={cn(
                                "inline-flex items-center justify-center rounded-md bg-white px-8 py-3 text-base font-medium text-gray-900 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            )}
                        >
                            {ctaText}
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}
