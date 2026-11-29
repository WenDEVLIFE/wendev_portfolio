"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ViewportSectionProps {
    children: ReactNode;
    minHeight: string;
    label: string;
}

export function ViewportSection({ children, minHeight, label }: ViewportSectionProps) {
    const [shouldRender, setShouldRender] = useState(false);
    const markerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const marker = markerRef.current;
        if (!marker || shouldRender) return;
        if (typeof IntersectionObserver === "undefined") {
            const fallbackId = window.setTimeout(() => setShouldRender(true), 0);
            return () => window.clearTimeout(fallbackId);
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldRender(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "600px 0px" },
        );

        observer.observe(marker);
        return () => observer.disconnect();
    }, [shouldRender]);

    return (
        <div ref={markerRef} style={{ minHeight }} aria-busy={shouldRender ? undefined : true}>
            {shouldRender ? (
                children
            ) : (
                <div className="w-full" style={{ minHeight }}>
                    <span className="sr-only">Loading {label}</span>
                </div>
            )}
        </div>
    );
}
