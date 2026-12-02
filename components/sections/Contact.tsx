"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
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
        <section id="contact" className="relative px-4 py-24 sm:px-6 md:px-12 md:py-32 lg:px-20">
            <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-black/10 dark:shadow-black/30 lg:grid-cols-[1.08fr_0.92fr] lg:rounded-[3rem]">
                <div className="p-6 sm:p-10 md:p-14 lg:p-16">
                    <div className="mb-10 max-w-2xl">
                    <h2 className="mb-5 max-w-xl bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-4xl font-black leading-[0.98] tracking-tighter text-transparent sm:text-5xl md:text-7xl">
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
                                <input type="text" id="name" placeholder={content.formPlaceholders.name} className="h-14 w-full rounded-2xl border border-border bg-muted px-5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:bg-background" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{content.formLabels.email}</label>
                                <input type="email" id="email" placeholder={content.formPlaceholders.email} className="h-14 w-full rounded-2xl border border-border bg-muted px-5 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:bg-background" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{content.formLabels.message}</label>
                            <textarea id="message" placeholder={content.formPlaceholders.message} rows={5} className="w-full resize-none rounded-2xl border border-border bg-muted px-5 py-4 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-ring focus:bg-background" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
                        </div>

                        {showCaptcha && recaptchaSiteKey && (
                            <div className="flex w-full justify-center overflow-hidden sm:justify-start">
                                <Captcha siteKey={recaptchaSiteKey} theme={resolvedTheme === "light" ? "light" : "dark"} onChange={setRecaptchaToken} className="origin-left scale-90 sm:scale-100" />
                            </div>
                        )}

                        <button type="submit" disabled={isPending || !recaptchaSiteKey} className="group mt-1 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-8 text-sm font-bold uppercase tracking-wider text-accent-foreground transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 sm:w-fit">
                            {isPending ? content.sendingText : content.sendText}
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                    </form>

                    <a href={`mailto:${content.email}`} className="mt-10 flex w-fit items-center gap-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
                        <Mail className="h-4 w-4" />
                        {content.email}
                    </a>
                </div>

                <div className="relative min-h-[520px] overflow-hidden border-t border-border lg:min-h-full lg:border-l lg:border-t-0">
                    <Image src="/assets/profile/ceo.png" alt="Frouen Medina Jr., full stack developer" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-center grayscale transition duration-700 hover:scale-105 hover:grayscale-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
                        <p className="mb-4 max-w-sm text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Let&apos;s turn a good idea into something people love to use.</p>
                        <div className="space-y-3">
                            {reasonsToReachOut.map((reason) => (
                                <div key={reason} className="flex items-start gap-2 text-sm text-white/75">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                                    <span>{reason}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
