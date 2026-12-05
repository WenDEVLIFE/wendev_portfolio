import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Background } from "@/components/ui/Background";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { LazySections } from "@/components/ui/LazySections";
import { getSiteContent } from "@/lib/site-content";

export const revalidate = 60;
export default async function Home() {
  const content = await getSiteContent();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://wendev.life/#person",
        name: "Frouen Medina Jr.",
        url: "https://wendev.life/",
        jobTitle: "Full-Stack Developer",
        description: "Full-stack developer in the Philippines building web, mobile, and AI-enabled products.",
        image: "https://wendev.life/assets/profile/ceo.png",
        sameAs: [
          "https://github.com/wendevlife",
          "https://linkedin.com/in/wendevlife",
          "https://www.facebook.com/WenDevLife",
        ],
        knowsAbout: ["React", "Node.js", "Flutter", "Python", "Firebase", "AI product development"],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://wendev.life/#business",
        name: "Wendev",
        url: "https://wendev.life/",
        logo: "https://wendev.life/assets/logo/WHITE-LOGO-PNG.png",
        email: `mailto:${content.contact.email}`,
        founder: { "@id": "https://wendev.life/#person" },
        areaServed: "Philippines",
        knowsAbout: ["Web development", "Mobile app development", "AI-enabled applications"],
      },
      {
        "@type": "WebSite",
        "@id": "https://wendev.life/#website",
        url: "https://wendev.life/",
        name: "Wendev",
        publisher: { "@id": "https://wendev.life/#person" },
        inLanguage: "en-PH",
      },
      {
        "@type": "WebPage",
        "@id": "https://wendev.life/#webpage",
        url: "https://wendev.life/",
        name: "Full-Stack Developer in the Philippines | Wendev",
        isPartOf: { "@id": "https://wendev.life/#website" },
        about: { "@id": "https://wendev.life/#person" },
        datePublished: "2026-01-01",
        dateModified: "2026-12-05",
        inLanguage: "en-PH",
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Background />
      <Navbar content={content.nav} />
      <main className="mx-auto max-w-[1920px] px-4 pt-16 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <Hero content={content.hero} />
        <About />
        <LazySections contactContent={content.contact} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
