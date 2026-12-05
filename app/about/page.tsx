import type { Metadata } from "next";
import { About } from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About Frouen Medina Jr.",
  description: "Learn about Frouen Medina Jr. and Wendev, an independent full-stack development practice in the Philippines.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <main className="mx-auto max-w-[1920px] px-4 pt-16 sm:px-6 md:px-8 lg:px-12 xl:px-20"><About /></main>;
}
