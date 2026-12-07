"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useTheme } from "next-themes";
import type { SiteContent } from "@/lib/default-content";

const Captcha = dynamic(() => import("@/components/ui/Captcha").then((module) => module.Captcha), { ssr: false });

interface ContactProps {
    content: SiteContent["contact"];
}

const reasonsToReachOut = [
    "Clear communication from kickoff to launch",
    "Thoughtful solutions built around your goals",
    "A reliable partner for web and mobile products",
];

export function Contact({ content }: ContactProps) {
    const { resolvedTheme } = useTheme();
    const [isPending, setIsPending] = useState(false);
    const [showCaptcha, setShowCaptcha] = useState(false);
    const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
    const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!recaptchaSiteKey) {
            toast.error("Contact form verification is temporarily unavailable. Please email me directly.");
            return;
        }

        if (!recaptchaToken) {
            toast.error("Please complete the reCAPTCHA verification.");
            return;
        }

        setIsPending(true);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, recaptchaToken }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || "Something went wrong");

            toast.success(data.success);
            setFormData({ name: "", email: "", message: "" });
            setRecaptchaToken(null);
            setShowCaptcha(false);
        } catch (error: unknown) {
            toast.error(error instanceof Error ? error.message : "Something went wrong");
        } finally {
            setIsPending(false);
        }
    };

    return (
        <section id="contact" className="relative border-y border-border py-24 sm:py-28 md:py-32">
            <div className="mx-auto grid max-w-7xl lg:grid-cols-[1.08fr_0.92fr]">
                <div className="px-4 sm:px-6 md:px-10 lg:px-16 lg:py-8">
                    <div className="mb-10 max-w-2xl">
                        <h2 className="font-display mb-5 max-w-xl text-4xl leading-[0.98] tracking-[-0.03em] text-foreground sm:text-5xl md:text-7xl">
                            {content.heading}
                        </h2>
                        <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                            {content.description}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} onFocus={() => setShowCaptcha(true)} className="flex max-w-xl flex-col gap-5 font-sans">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{content.formLabels.name}</label>
                                <input type="text" id="name" placeholder={content.formPlaceholders.name} className="h-14 w-full rounded-md border border-border bg-muted px-5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:bg-background" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{content.formLabels.email}</label>
                                <input type="email" id="email" placeholder={content.formPlaceholders.email} className="h-14 w-full rounded-md border border-border bg-muted px-5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:bg-background" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{content.formLabels.message}</label>
                            <textarea id="message" placeholder={content.formPlaceholders.message} rows={5} className="w-full resize-none rounded-md border border-border bg-muted px-5 py-4 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:bg-background" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
                        </div>

                        {showCaptcha && recaptchaSiteKey && (
                            <div className="flex w-full justify-center overflow-hidden sm:justify-start">
                                <Captcha siteKey={recaptchaSiteKey} theme={resolvedTheme === "light" ? "light" : "dark"} onChange={setRecaptchaToken} className="origin-left scale-90 sm:scale-100" />
                            </div>
                        )}

                        <button type="submit" disabled={isPending || !recaptchaSiteKey} className="group mt-1 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-8 text-sm font-bold uppercase tracking-wider text-accent-foreground transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 sm:w-fit">
                            {isPending ? content.sendingText : content.sendText}
                            <ArrowRightUpIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                    </form>

                    <a href={`mailto:${content.email}`} className="mt-10 flex w-fit items-center gap-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
                        <LetterIcon className="h-4 w-4" />
                        {content.email}
                    </a>
                </div>

                <figure className="relative min-h-[520px] overflow-hidden border-t border-border lg:min-h-full lg:border-l lg:border-t-0">
                    <picture>
                        <Image src="/assets/profile/work.jpg" alt="Frouen Medina Jr. reviewing a web application build at his desk" width={1536} height={2048} sizes="(min-width: 1024px) 42vw, 100vw" className="absolute inset-0 h-full w-full object-cover object-center grayscale transition duration-700 hover:scale-105 hover:grayscale-0" />
                    </picture>
                    <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
                        <p className="mb-4 max-w-sm text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Let&apos;s turn your good idea into something people love to use, with clear goals, a focused first release, and a partner who stays available after launch.</p>
                        <span className="mb-4 block max-w-sm text-xs leading-relaxed text-white/70">Pictured: Frouen Medina Jr. reviewing a web application build at his desk.</span>
                        <div className="space-y-3">
                            {reasonsToReachOut.map((reason) => (
                                <div key={reason} className="flex items-start gap-2 text-sm text-white/75">
                                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                                    <span>{reason}</span>
                                </div>
                            ))}
                        </div>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
