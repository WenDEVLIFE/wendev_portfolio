import type { PublicReview } from "@/lib/reviews";

interface TestimonialProps {
    review?: PublicReview;
    reviewCount: number;
    averageRating: number;
}

const DEVELOPER_QUOTE =
    "I listen first, build second. Every feature starts with a written goal, so scope stays honest and nothing gets built just because it looks impressive.";

function formatDate(value: string) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;
    return {
        iso: date.toISOString(),
        label: date.toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" }),
    };
}

export function Testimonial({ review, reviewCount, averageRating }: TestimonialProps) {
    const date = review ? formatDate(review.createdAt) : null;
    const hasReviews = Boolean(review) && reviewCount > 0;

    return (
        <section
            aria-labelledby="testimonial-heading"
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:px-10 lg:px-16"
        >
            <div className="grid gap-8 border-y border-border py-10 md:grid-cols-[0.72fr_1.28fr] md:items-start md:gap-14">
                <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">
                        {hasReviews ? "Client feedback" : "Working style"}
                    </p>
                    <h2
                        id="testimonial-heading"
                        className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl"
                    >
                        {hasReviews ? "What clients say" : "How Wendev works"}
                    </h2>
                    {hasReviews ? (
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                            {reviewCount} client {reviewCount === 1 ? "review" : "reviews"} are published on this
                            site, with an average rating of {averageRating.toFixed(1)} out of 5. Each entry is
                            reviewed before it appears; therefore, the original wording is kept.
                        </p>
                    ) : (
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                            Every engagement is shaped around clear communication, a focused first release, and
                            code that the next developer can test and maintain.
                        </p>
                    )}
                </div>
                <figure className="relative border-l border-accent pl-6 md:pl-8">
                    <blockquote
                        cite="https://wendev.life/#reviews"
                        className="font-display text-xl leading-snug tracking-[-0.01em] text-foreground md:text-2xl"
                    >
                        &ldquo;{hasReviews && review ? review.content.trim() : DEVELOPER_QUOTE}&rdquo;
                    </blockquote>
                    <figcaption className="mt-5 text-sm text-muted-foreground">
                        &mdash;{" "}
                        <span className="font-semibold text-foreground">
                            {hasReviews && review ? review.reviewerName.trim() : "Frouen Medina Jr."}
                        </span>
                        {hasReviews && review?.company ? `, ${review.company.trim()}` : ", full-stack developer at Wendev"}
                        {date ? (
                            <>
                                {" "}
                                <time dateTime={date.iso} className="font-mono text-xs">
                                    {date.label}
                                </time>
                            </>
                        ) : null}
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
