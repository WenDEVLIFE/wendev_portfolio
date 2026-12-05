import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Explore selected web, mobile, and application projects built by Wendev.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <main className="mx-auto max-w-[1920px] px-4 pt-16 sm:px-6 md:px-8 lg:px-12 xl:px-20"><Projects /></main>;
}
