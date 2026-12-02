"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { HamburgerMenuIcon } from "@solar-icons/react/linear/hamburger-menu";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { SunIcon } from "@solar-icons/react/linear/sun";
import { MoonIcon } from "@solar-icons/react/linear/moon";
import { useTheme } from "next-themes";
import type { SiteContent } from "@/lib/default-content";

interface NavbarProps {
    content: SiteContent["nav"];
}

export function Navbar({ content }: NavbarProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    // next-themes resolves the active theme after hydration. Reading resolvedTheme
    // during the first client render makes the theme buttons appear in the client
    // tree but not in the server HTML, so gate on an explicit mount flag instead.
    const [mounted, setMounted] = useState(false);
    const { resolvedTheme, setTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed inset-x-0 top-0 z-50 mx-auto flex min-h-16 w-full items-center justify-between border-b border-border bg-background px-4 py-4 transition-colors duration-300 sm:px-6 md:px-10 lg:px-16 ${
                isScrolled ? "shadow-sm" : ""
            }`}
        >
            <div className="flex items-center">
                <Image
                    src={content.logo}
                    alt={content.logoAlt}
                    width={100}
                    height={32}
                    loading="eager"
                    className="h-6 md:h-8 w-auto object-contain brightness-0 dark:brightness-100"
                />
            </div>

            {/* Desktop Menu */}
            <div className="hidden gap-8 text-sm font-medium md:flex text-muted-foreground">
                {content.links.map(link => (
                    <a key={link.href} href={link.href} className="hover:text-foreground transition-colors duration-300">{link.label}</a>
                ))}
            </div>
            <div className="hidden md:flex items-center gap-2">
                {mounted && (
                    <button
                        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                        className="p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        aria-label="Toggle theme"
                        title={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
                    >
                            {resolvedTheme === 'dark' ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
                    </button>
                )}
            </div>

            {/* Mobile Toggle */}
            <button
                className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation"
            >
                {isMobileMenuOpen ? <CloseIcon className="h-6 w-6" /> : <HamburgerMenuIcon className="h-6 w-6" />}
            </button>

            {/* Mobile Dropdown */}
            {isMobileMenuOpen && (
                    <div
                        className="absolute left-0 top-full w-full border-b border-border bg-background p-6 shadow-lg md:hidden"
                        id="mobile-navigation"
                    >
                        <div className="flex flex-col gap-6 text-center text-lg font-medium text-muted-foreground">
                            {content.links.map(link => (
                                <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="hover:text-foreground transition-colors">{link.label}</a>
                            ))}
                            {mounted && (
                                <button
                                    onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                                    className="flex items-center justify-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                                    aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
                                >
                                    {resolvedTheme === 'dark' ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
                                    {resolvedTheme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                                </button>
                            )}
                        </div>
                    </div>
                )}
        </nav>
    );
}
