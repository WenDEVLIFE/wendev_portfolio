"use client";

import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { PROJECT_SECTIONS } from "@/lib/project-sections";

interface Project {
    id: string;
    name: string;
    description: string;
    tags: string[];
    url: string;
    domain: string;
    image: string;
    section?: string;
}

const ICON_MAP: Record<string, string> = {
    "React": "/assets/icons/reactjs.svg",
    "Node.js": "/assets/icons/nigganodes.svg",
    "JavaScript": "/assets/icons/javascript.svg",
    "Flutter": "/assets/icons/flutter.svg",
    "Dart": "/assets/icons/dart.svg",
    "Firebase": "/assets/icons/firebase.svg",
    "Kotlin": "/assets/icons/kotlin.svg",
    "Swift": "/assets/icons/swift.svg",
    "Python": "/assets/icons/python.svg",
    "Docker": "/assets/icons/docker.svg",
    "PostgreSQL": "/assets/icons/pgsql.svg",
    "MongoDB": "/assets/icons/mongodb.svg",
    "MySQL": "/assets/icons/mysql.svg",
    "Java": "/assets/icons/java.svg",
    "Jetpack Compose": "/assets/icons/jetpackcompose.svg",
    "TensorFlow": "/assets/icons/tensorflow.svg",
    "Supabase": "/assets/icons/supabase.svg",
    "Jupyter Notebooks": "/assets/icons/jupyter.svg",
};

export function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [showAll, setShowAll] = useState(false);
    const [activeFilter, setActiveFilter] = useState<string>("All");
    // Keep the initial desktop grid balanced: two complete rows instead of
    // leaving the fifth card alone in the final row.
    const INITIAL_COUNT = 6;
    const customEasing: [number, number, number, number] = [0.22, 1, 0.36, 1];

    useEffect(() => {
        fetch("/api/projects")
            .then(res => res.json())
            .then(data => setProjects(data.projects || []))
            .catch(() => {});
    }, []);

    useEffect(() => {
        if (!selectedImage) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setSelectedImage(null);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [selectedImage]);

    const availableSections = useMemo(() => {
        const used = new Set(projects.map(p => p.section).filter(Boolean) as string[]);
        return ["All", ...PROJECT_SECTIONS.filter(s => used.has(s))];
    }, [projects]);

    const filtered = useMemo(() => {
        if (activeFilter === "All") return projects;
        return projects.filter(p => p.section === activeFilter);
    }, [projects, activeFilter]);

    const displayed = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

    return (
        <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:px-10 md:py-32 lg:px-16">
            <div className="mb-12 flex flex-col gap-4 border-b border-border pb-6 md:mb-16 md:flex-row md:items-end md:justify-between">
                <div>
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">02 / Selected work</span>
                    <h2 className="font-display text-4xl leading-none tracking-[-0.03em] md:text-6xl">Solutions That Drive Impact</h2>
                </div>
                <div className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                    <p>This portfolio shows you selected web, mobile, and application work built around real business needs. Each project balances a clear user experience with maintainable engineering, measurable constraints, and the integrations required for the product to work beyond a demo. For example, the work spans customer-facing interfaces, operational tools, and mobile products.</p>
                    <ul className="mt-4 grid gap-1 text-xs sm:grid-cols-2">
                        <li>Clear product and user goals</li>
                        <li>Maintainable technical foundations</li>
                        <li>Responsive web and mobile delivery</li>
                        <li>Practical integrations and launch support</li>
                    </ul>
                    <p className="mt-4 text-sm leading-relaxed">However, the best implementation is not always the most complex one. The goal is to choose an approach that keeps the product useful today while leaving room for responsible growth, testing, and future improvements.</p>
                </div>
            </div>

            {availableSections.length > 1 && (
                <div className="mb-10 flex flex-wrap gap-2">
                    {availableSections.map(section => (
                        <button
                            key={section}
                            onClick={() => { setActiveFilter(section); setShowAll(false); }}
                            className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                                activeFilter === section
                                    ? "bg-foreground text-background"
                                    : "bg-muted text-muted-foreground border border-border hover:text-foreground"
                            }`}
                        >
                            {section}
                        </button>
                    ))}
                </div>
            )}

            <div className="grid gap-6 md:grid-cols-2 md:gap-8">
                {displayed.map((project, i) => (
                    <motion.div
                        key={project.name}
                        initial={{ y: 24, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: i * 0.05, ease: customEasing }}
                        className="group overflow-hidden border border-border bg-card transition-colors duration-300 hover:bg-muted"
                    >
                        <figure
                            className="relative aspect-[16/10] overflow-hidden cursor-zoom-in"
                            onClick={() => project.image && setSelectedImage(project.image)}
                            onKeyDown={(event) => {
                                if (project.image && (event.key === "Enter" || event.key === " ")) {
                                    event.preventDefault();
                                    setSelectedImage(project.image);
                                }
                            }}
                            role={project.image ? "button" : undefined}
                            tabIndex={project.image ? 0 : undefined}
                            aria-label={project.image ? `View ${project.name} image` : undefined}
                        >
                            {project.image ? (
                                <picture className="absolute inset-0">
                                    <Image
                                        src={project.image}
                                        alt={`${project.name} project screenshot by Wendev`}
                                        width={1600}
                                        height={1000}
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        className="absolute inset-0 h-full w-full object-cover z-0 transition-transform duration-700 group-hover:scale-105"
                                    />
                                </picture>
                            ) : (
                                <div className="flex h-full items-center justify-center p-8 z-0 relative">
                                    <span className="text-muted-foreground font-mono text-xs uppercase tracking-widest">{project.name}</span>
                                </div>
                            )}
                            <figcaption className="sr-only">
                                Screenshot of {project.name}: {project.description.replace(/\s+/g, " ").trim()}
                            </figcaption>
                            <div className="absolute top-4 left-4 z-20 flex gap-2">
                                <span className="border border-white/40 bg-black/70 px-2 py-1 text-[10px] text-white">0{i + 1}</span>
                                {project.domain && <span className="border border-white/40 bg-black/70 px-2 py-1 text-[10px] text-white">{project.domain}</span>}
                                {project.section && <span className="border border-white/40 bg-black/70 px-2 py-1 text-[10px] text-white">{project.section}</span>}
                            </div>
                        </figure>
                        <div className="p-5 md:p-6">
                            <h3 className="mb-3 text-xl md:text-2xl font-bold tracking-tight">{project.name}</h3>
                            <p className="mb-4 text-sm text-muted-foreground leading-relaxed font-light line-clamp-2">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-5">
                                {project.tags.map(tag => (
                                    <div key={tag} className="flex items-center gap-1 border-b border-border px-1 py-1">
                                        {ICON_MAP[tag] && (
                                            <span aria-hidden="true" className="h-3 w-3 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${ICON_MAP[tag]})` }} />
                                        )}
                                        <span className="text-[10px] font-semibold tracking-wide text-muted-foreground">{tag}</span>
                                    </div>
                                ))}
                            </div>
                            <a href={project.url} target="_blank" rel="noopener noreferrer" className="group/btn inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors hover:text-muted-foreground">
                                View Project
                                <ArrowRightUpIcon className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filtered.length > INITIAL_COUNT && (
                <div className="flex justify-center mt-12">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-muted border border-border text-sm font-medium hover:bg-muted/80 transition-all"
                    >
                        {showAll ? "Show Less" : `View More (${filtered.length - INITIAL_COUNT} more)`}
                        <AltArrowDownIcon className={`w-4 h-4 transition-transform ${showAll ? "rotate-180" : ""}`} />
                    </button>
                </div>
            )}

            {filtered.length === 0 && projects.length > 0 && (
                <div className="flex justify-center mt-8">
                    <p className="text-muted-foreground text-sm">No projects in this section yet.</p>
                </div>
            )}

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-8 cursor-zoom-out"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Project image preview"
                    >
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-6 right-6 z-[110] p-2 bg-muted hover:bg-muted/80 rounded-full text-foreground transition-colors"
                            aria-label="Close project image preview"
                        >
                            <CloseIcon className="w-6 h-6" />
                        </button>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-6xl aspect-[16/10] overflow-hidden border border-white/20 sm:aspect-video"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={selectedImage}
                                alt="Expanded screenshot of a Wendev project"
                                width={1600}
                                height={1000}
                                sizes="(min-width: 1152px) 1152px, 100vw"
                                className="h-full w-full object-contain bg-background/50"
                                quality={100}
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
