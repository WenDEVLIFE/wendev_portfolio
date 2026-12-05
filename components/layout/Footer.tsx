import { CodeIcon } from "@solar-icons/react/linear/code";
import type { SiteContent } from "@/lib/default-content";

interface FooterProps {
    content: SiteContent["footer"];
}

export function Footer({ content }: FooterProps) {
    const links = content.links.some(link => link.href === "https://www.facebook.com/WenDevLife")
        ? content.links
        : [...content.links, { label: "Facebook", href: "https://www.facebook.com/WenDevLife" }];

    return (
        <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-border px-6 py-8 text-sm text-muted-foreground md:flex-row md:px-10 lg:px-16 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-3">
                <CodeIcon className="h-4 w-4 hidden md:block" />
                <span>{content.copyright}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                <a href="/about" className="hover:text-foreground transition-colors">About</a>
                <a href="/work" className="hover:text-foreground transition-colors">Work</a>
                <a href="/contact" className="hover:text-foreground transition-colors">Contact</a>
                <a href="/terms" className="hover:text-foreground transition-colors">Terms of Service</a>
                {links.map(link => (
                    <a key={link.href} href={link.href} className="hover:text-foreground transition-colors">{link.label}</a>
                ))}
                <a href="/privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</a>
            </div>
        </footer>
    );
}
