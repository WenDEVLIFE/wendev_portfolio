import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/lib/default-content";

interface HeroProps {
    content: SiteContent["hero"];
}

export function Hero({ content }: HeroProps) {
    return (
        <section className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 border-b border-border px-4 py-20 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:px-10 md:py-24 lg:px-16">
            <div className="order-2 md:order-1">
                <nav aria-label="Breadcrumb" className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <ol className="flex flex-wrap items-center gap-2">
                        <li><Link href="/" className="underline underline-offset-4 hover:text-foreground">Home</Link></li>
                        <li aria-hidden="true" className="text-border">/</li>
                        <li aria-current="page" className="text-foreground">Full-Stack Development</li>
                    </ol>
                </nav>
                <p className="mb-6 max-w-xl text-sm leading-relaxed text-muted-foreground">Wendev helps you plan, design, and build dependable web, mobile, and AI-enabled products that turn your complex requirements into practical tools.</p>
                <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="text-accent">Services</span>
                    <span>Web development</span>
                    <span aria-hidden="true" className="text-border">·</span>
                    <span>Mobile apps</span>
                    <span aria-hidden="true" className="text-border">·</span>
                    <span>AI-enabled products</span>
                </div>
                <nav aria-label="Table of contents" className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    <span className="text-accent">On this page</span>
                    <a href="#about" className="underline underline-offset-4 hover:text-foreground">About</a>
                    <a href="#projects" className="underline underline-offset-4 hover:text-foreground">Work</a>
                    <a href="#reviews" className="underline underline-offset-4 hover:text-foreground">Reviews</a>
                    <a href="#contact" className="underline underline-offset-4 hover:text-foreground">Contact</a>
                </nav>
                <div className="mb-8 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    {content.badge} <span className="mx-2 text-accent">/</span> Independent developer
                </div>
                <h1
                    className="font-display max-w-4xl text-6xl leading-[0.9] tracking-[-0.045em] text-foreground sm:text-7xl md:text-8xl lg:text-[clamp(5rem,9vw,9.5rem)]"
                    dangerouslySetInnerHTML={{ __html: content.name }}
                />
                <div className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">By Frouen Medina Jr., founder and full-stack developer</div>
                <div className="mt-10 flex max-w-2xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                    <p className="max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">
                        {content.tagline}
                    </p>
                    <div className="flex shrink-0 flex-col gap-3 sm:items-end">
                        <a href={content.ctaPrimary.href} className="inline-flex h-12 items-center justify-center border border-accent bg-accent px-6 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5 active:translate-y-0">
                            {content.ctaPrimary.label}
                        </a>
                        <a href={content.ctaSecondary.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground">
                            {content.ctaSecondary.label}
                        </a>
                    </div>
                </div>
            </div>

            <div className="order-1 relative mx-auto w-full max-w-md md:order-2 md:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden border border-foreground bg-muted">
                    <picture>
                        <Image
                            src={content.profileImage}
                            alt="Frouen Medina Jr., full-stack developer in the Philippines"
                            width={433}
                            height={577}
                            sizes="(min-width: 768px) 35vw, 90vw"
                            className="absolute inset-0 h-full w-full object-cover grayscale transition duration-500 hover:grayscale-0"
                            preload
                        />
                    </picture>
                </div>
                <div className="absolute -bottom-4 -left-4 border border-accent bg-background px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-foreground">
                    Wendev / 2026
                </div>
            </div>
        </section>
    );
}
