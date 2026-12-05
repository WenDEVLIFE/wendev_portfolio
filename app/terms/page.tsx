import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the Wendev website and discussing development services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-foreground">
      <article>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-accent">Legal</p>
        <h1 className="font-display text-5xl tracking-[-0.04em]">Terms of Service</h1>
        <p className="mt-4 text-sm text-muted-foreground"><time dateTime="2026-12-05">Last updated December 5, 2026</time></p>
        <div className="mt-12 space-y-8 text-base leading-relaxed text-muted-foreground">
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">Website use</h2><p>This website provides information about Wendev and its development services. You may use the content for personal or business evaluation, but you may not copy, misrepresent, or misuse the site.</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">Project discussions</h2><p>Submitting the contact form starts a conversation and does not create a client relationship or guarantee availability. Scope, timelines, pricing, ownership, and support are agreed separately in writing.</p></section>
          <section><h2 className="mb-3 text-2xl font-semibold text-foreground">Contact</h2><p>Questions about these terms can be sent to <a className="text-foreground underline" href="mailto:medinajrfrouen@gmail.com">medinajrfrouen@gmail.com</a>.</p></section>
        </div>
      </article>
    </main>
  );
}
