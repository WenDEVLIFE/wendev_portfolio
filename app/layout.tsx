import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { DeferredToaster } from "@/components/ui/DeferredToaster";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wendev | Portfolio",
  description: "Web Developer & Designer Portfolio - Crafting premium digital experiences.",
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
