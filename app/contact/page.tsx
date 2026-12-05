import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Contact Wendev",
  description: "Contact Frouen Medina Jr. about web, mobile, and AI-enabled product development.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const content = await getSiteContent();
  return <main className="mx-auto max-w-[1920px] px-4 pt-16 sm:px-6 md:px-8 lg:px-12 xl:px-20"><Contact content={content.contact} /></main>;
}
