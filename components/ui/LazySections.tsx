"use client";

import dynamic from "next/dynamic";
import type { SiteContent } from "@/lib/default-content";
import { ChatBotLauncher } from "@/components/ui/ChatBotLauncher";
import { ViewportSection } from "@/components/ui/ViewportSection";

// Lazy load below-fold sections — only load when scrolled into view
const Projects = dynamic(() => import("@/components/sections/Projects").then(m => ({ default: m.Projects })), { ssr: false });
const Reviews = dynamic(() => import("@/components/sections/Reviews").then(m => ({ default: m.Reviews })), { ssr: false });
const Contact = dynamic(() => import("@/components/sections/Contact").then(m => ({ default: m.Contact })), { ssr: false });

interface LazySectionsProps {
  contactContent: SiteContent["contact"];
}

export function LazySections({ contactContent }: LazySectionsProps) {
  return (
    <>
      <ViewportSection minHeight="900px" label="projects">
        <Projects />
      </ViewportSection>
      <ViewportSection minHeight="650px" label="reviews">
        <Reviews />
      </ViewportSection>
      <ViewportSection minHeight="900px" label="contact form">
        <Contact content={contactContent} />
      </ViewportSection>
      <ChatBotLauncher />
    </>
  );
}
