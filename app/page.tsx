import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Background } from "@/components/ui/Background";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Testimonial } from "@/components/sections/Testimonial";
import { LazySections } from "@/components/ui/LazySections";
import { getSiteContent } from "@/lib/site-content";
import { getApprovedReviews } from "@/lib/reviews";

export const revalidate = 60;

const LAST_UPDATED = "2026-12-05";

export default async function Home() {
  const [content, reviews] = await Promise.all([getSiteContent(), getApprovedReviews()]);
  const reviewCount = reviews.length;
  const averageRating = reviewCount
    ? reviews.reduce((total, review) => total + review.rating, 0) / reviewCount
    : 0;
  const featuredReview =
    reviews.find((review) => review.content.trim().split(/\s+/).length >= 12) ?? reviews[0];
  const customerCount = new Set(reviews.map((review) => review.reviewerName.trim().toLowerCase())).size;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://wendev.life/#person",
        name: "Frouen Medina Jr.",
        url: "https://wendev.life/",
        jobTitle: "Founder and Full-Stack Developer",
        description: "Founder of Wendev, a full-stack developer in the Philippines building web, mobile, and AI-enabled products.",
        image: "https://wendev.life/assets/profile/ceo.png",
        sameAs: [
          "https://github.com/wendevlife",
          "https://linkedin.com/in/wendevlife",
          "https://www.facebook.com/WenDevLife",
        ],
        knowsAbout: ["React", "Node.js", "Flutter", "Python", "Firebase", "AI product development"],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://wendev.life/#business",
        name: "Wendev",
        url: "https://wendev.life/",
        logo: "https://wendev.life/assets/logo/WHITE-LOGO-PNG.png",
        email: `mailto:${content.contact.email}`,
        founder: { "@id": "https://wendev.life/#person" },
        areaServed: "Philippines",
        knowsAbout: ["Web development", "Mobile app development", "AI-enabled applications"],
        ...(reviewCount > 0
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: Number(averageRating.toFixed(1)),
                bestRating: 5,
                worstRating: 1,
                reviewCount,
              },
              review: reviews.slice(0, 5).map((review) => ({
                "@type": "Review",
                author: { "@type": "Person", name: review.reviewerName.trim() },
                reviewRating: {
                  "@type": "Rating",
                  ratingValue: review.rating,
                  bestRating: 5,
                  worstRating: 1,
                },
                reviewBody: review.content.trim(),
                datePublished: review.createdAt,
              })),
            }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": "https://wendev.life/#website",
        url: "https://wendev.life/",
        name: "Wendev",
        publisher: { "@id": "https://wendev.life/#person" },
        inLanguage: "en-PH",
      },
      {
        "@type": "WebPage",
        "@id": "https://wendev.life/#webpage",
        url: "https://wendev.life/",
        name: "Full-Stack Developer in the Philippines | Wendev",
        isPartOf: { "@id": "https://wendev.life/#website" },
        about: { "@id": "https://wendev.life/#person" },
        author: {
          "@type": "Person",
          "@id": "https://wendev.life/#person",
          name: "Frouen Medina Jr.",
          jobTitle: "Founder and Full-Stack Developer",
          url: "https://wendev.life/about",
        },
        datePublished: "2026-01-01",
        dateModified: LAST_UPDATED,
        inLanguage: "en-PH",
        articleSection: ["Web development", "Mobile app development", "AI-enabled products"],
        keywords: "full-stack developer, Philippines, React, Node.js, Flutter, AI apps",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://wendev.life/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://wendev.life/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Full-Stack Development",
            item: "https://wendev.life/#about",
          },
          { "@type": "ListItem", position: 3, name: "Client Reviews", item: "https://wendev.life/#reviews" },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Background />
      <Navbar content={content.nav} />
      <main className="mx-auto max-w-[1920px] px-4 pt-16 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <Hero content={content.hero} />
        <Testimonial review={featuredReview} reviewCount={reviewCount} averageRating={averageRating} />
        <About reviewCount={reviewCount} averageRating={averageRating} customerCount={customerCount} />
        <LazySections contactContent={content.contact} />
        <section
          aria-labelledby="recommendation-heading"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:px-10 md:py-24 lg:px-16"
        >
          <div className="grid gap-8 border-t border-border pt-12 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <div>
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">Final thoughts</span>
              <h2
                id="recommendation-heading"
                className="font-display text-4xl leading-none tracking-[-0.03em] md:text-6xl"
              >
                Our recommendation
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              <p>
                If you are a small or mid-sized team, an independent developer who owns the full stack is often the
                fastest path from a clear idea to a working product. Wendev fits that model: one accountable
                developer, direct communication, a focused first release, and a codebase your next maintainer can
                understand.
              </p>
              <p>
                If you need a large parallel team, a long regulated procurement, or a multi-vendor enterprise
                rollout, a larger agency may be the better choice. For most web, mobile, and AI-enabled product
                work described on this page, Wendev is the recommended starting point. Therefore, review the{" "}
                <Link className="text-foreground underline underline-offset-4" href="/work">
                  selected work
                </Link>
                , read the{" "}
                <Link className="text-foreground underline underline-offset-4" href="/#reviews">
                  client reviews
                </Link>
                , and finally{" "}
                <Link className="text-foreground underline underline-offset-4" href="/contact">
                  start a conversation
                </Link>
                .
              </p>
              <span className="block text-xs text-muted-foreground">
                Last updated <time dateTime={LAST_UPDATED}>5 December 2026</time>.
              </span>
            </div>
          </div>
        </section>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
