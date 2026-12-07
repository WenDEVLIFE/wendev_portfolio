import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { DeferredToaster } from "@/components/ui/DeferredToaster";
import { ResourceHints } from "@/components/ui/ResourceHints";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3eee6" },
    { media: "(prefers-color-scheme: dark)", color: "#071b46" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://wendev.life"),
  title: {
    default: "Full-Stack Developer in the Philippines | Wendev",
    template: "%s | Wendev",
  },
  description:
    "Frouen Medina Jr. is a full-stack developer in the Philippines building reliable web, mobile, and AI-enabled products for modern businesses.",
  applicationName: "Wendev",
  authors: [{ name: "Frouen Medina Jr.", url: "https://wendev.life" }],
  creator: "Frouen Medina Jr.",
  publisher: "Wendev",
  manifest: "/manifest.json",
  other: {
    indexnow: "https://www.wendev.life/3ac354ceb56f400491cdf7dc2fcd95ed.txt",
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-PH": "/",
      "x-default": "/",
    },
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  openGraph: {
    type: "website",
    url: "https://wendev.life/",
    siteName: "Wendev",
    title: "Full-Stack Developer in the Philippines | Wendev",
    description:
      "Web, mobile, and AI-enabled products built by Frouen Medina Jr., a full-stack developer in the Philippines.",
    locale: "en_PH",
    images: [{ url: "/assets/profile/ceo.png", width: 433, height: 577, alt: "Frouen Medina Jr., full-stack developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Full-Stack Developer in the Philippines | Wendev",
    description:
      "Web, mobile, and AI-enabled products built by Frouen Medina Jr.",
    images: ["/assets/profile/ceo.png"],
  },
  icons: {
    icon: "/favicon.png",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ResourceHints />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
          <DeferredToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
