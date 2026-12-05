import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { DeferredToaster } from "@/components/ui/DeferredToaster";
import "./globals.css";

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
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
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
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
          <DeferredToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
