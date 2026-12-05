import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy information for visitors and prospective clients of Wendev.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-foreground">
      <article>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-accent">Legal</p>
        <h1 className="font-display text-5xl tracking-[-0.04em]">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground"><time dateTime="2026-12-05">Last updated December 5, 2026</time></p>
        <div className="mt-12 space-y-8 text-base leading-relaxed text-muted-foreground">
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">Information you provide</h2><p>When you contact Wendev, you may provide your name, email address, and project details. This information is used to respond to your inquiry and discuss potential work.</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">How information is used</h2><p>Wendev uses submitted information only for communication, service delivery, security, and basic site operation. Personal information is not sold.</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">Contact</h2><p>For privacy questions, email <a className="text-foreground underline" href="mailto:medinajrfrouen@gmail.com">medinajrfrouen@gmail.com</a>.</p></section>
        </div>
      </article>
    </main>
  );
}
