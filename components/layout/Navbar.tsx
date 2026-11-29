"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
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
            className={`bg-card backdrop-blur-[24px] border border-border sticky top-6 z-50 mx-4 flex items-center justify-between rounded-full py-3 shadow-2xl shadow-black/20 dark:shadow-black/50 md:mx-auto ${
                isScrolled ? "max-w-5xl px-4" : "max-w-[88rem] px-6"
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
                        className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        aria-label="Toggle theme"
                        title={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
                    >
                        {resolvedTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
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
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-[calc(100%+12px)] w-full rounded-[2rem] border border-border bg-white/95 dark:bg-black/95 p-6 backdrop-blur-2xl shadow-2xl md:hidden"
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
                                    {resolvedTheme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                                    {resolvedTheme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
