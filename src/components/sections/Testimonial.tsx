export interface TestimonialProps {
    quote: string;
    authorArg: string;
    role?: string;
    avatar?: string;
}

export function Testimonial({ quote, authorArg, role, avatar }: TestimonialProps) {
    return (
        <section className="bg-slate-50 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <figure className="mx-auto max-w-2xl text-center">
                    <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                        />
                    </svg>
                    <blockquote className="mt-10 text-xl font-semibold leading-8 tracking-tight text-gray-900 sm:text-2xl sm:leading-9">
                        <p>"{quote}"</p>
                    </blockquote>
                    <figcaption className="mt-10 flex items-center justify-center gap-x-6">
                        {avatar && (
                            <img
                                className="h-10 w-10 rounded-full bg-gray-50"
                                src={avatar}
                                alt=""
                            />
                        )}
                        <div className="text-sm leading-6">
                            <div className="font-semibold text-gray-900">{authorArg}</div>
                            {role && <div className="text-gray-600">{role}</div>}
                        </div>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
