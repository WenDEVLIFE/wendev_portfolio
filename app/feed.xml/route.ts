import { DEFAULT_CONTENT } from "@/lib/default-content";

export const revalidate = 3600;

const SITE_URL = "https://wendev.life";

const ITEMS = [
    {
        title: "Full-Stack Developer in the Philippines",
        link: `${SITE_URL}/`,
        description:
            "Wendev helps businesses plan, design, and build dependable web, mobile, and AI-enabled products with React, Next.js, Flutter, Node.js, and Python.",
    },
    {
        title: "About Wendev and Frouen Medina Jr.",
        link: `${SITE_URL}/about`,
        description:
            "Learn how Wendev approaches product discovery, scoping, build, review, testing, and launch for small and mid-sized teams.",
    },
    {
        title: "Selected work by Wendev",
        link: `${SITE_URL}/work`,
        description:
            "Selected web, mobile, internal, and AI-enabled projects built by Wendev, with the stack and public links for each one.",
    },
    {
        title: "Client reviews and testimonials",
        link: `${SITE_URL}/#reviews`,
        description:
            "Approved client reviews about communication, technical judgment, reliability, and delivery from Wendev engagements.",
    },
    {
        title: "Contact Wendev",
        link: `${SITE_URL}/contact`,
        description: "Start a project conversation with Frouen Medina Jr. and Wendev.",
    },
];

function escapeXml(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export function GET() {
    const lastBuildDate = new Date().toUTCString();
    const items = ITEMS.map(
        (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <description>${escapeXml(item.description)}</description>
    </item>`
    ).join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Wendev updates</title>
    <link>${SITE_URL}/</link>
    <description>${escapeXml(DEFAULT_CONTENT.hero.tagline)}</description>
    <language>en-PH</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
    });
}
