import Link from "next/link";
import { CpuIcon } from "@solar-icons/react/linear/cpu";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { AltArrowRightIcon } from "@solar-icons/react/linear/alt-arrow-right";
import { HandShakeIcon } from "@solar-icons/react/linear/hand-shake";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { DollarIcon } from "@solar-icons/react/linear/dollar";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";

const TECH_STACK = [
    { name: "Flutter", icon: "/assets/icons/flutter.svg" },
    { name: "React", icon: "/assets/icons/reactjs.svg" },
    { name: "Node.js", icon: "/assets/icons/nigganodes.svg" },
    { name: "Python", icon: "/assets/icons/python.svg" },
    { name: "Firebase", icon: "/assets/icons/firebase.svg" },
    { name: "Docker", icon: "/assets/icons/docker.svg" },
    { name: "PostgreSQL", icon: "/assets/icons/pgsql.svg" },
    { name: "MongoDB", icon: "/assets/icons/mongodb.svg" },
    { name: "TensorFlow", icon: "/assets/icons/tensorflow.svg" },
    { name: "Jupyter Notebooks", icon: "/assets/icons/jupyter.svg" },
    { name: "Supabase", icon: "/assets/icons/supabase.svg" },
    { name: "Jetpack Compose", icon: "/assets/icons/jetpackcompose.svg" },
    { name: "Swift", icon: "/assets/icons/swift.svg" },
    { name: "Kotlin", icon: "/assets/icons/kotlin.svg" },
    { name: "Java", icon: "/assets/icons/java.svg" },
];

const VALUES = [
    {
        icon: CheckCircleIcon,
        title: "Follow Your Requirements",
        description: "I listen first, build second. Every feature starts with a written goal, so scope stays honest and nothing gets built just because it looks impressive.",
    },
    {
        icon: HandShakeIcon,
        title: "Collaborate on Ideas",
        description: "Your vision matters. I work alongside you — refining, suggesting, and shaping ideas together, so decisions stay yours while the tradeoffs stay visible.",
    },
    {
        icon: DollarIcon,
        title: "Respect Your Budget",
        description: "No surprise costs. I negotiate fairly, explain what each phase buys, and deliver maximum value within the budget you can actually approve.",
    },
    {
        icon: ChatRoundIcon,
        title: "Always Approachable",
        description: "No question is too small. I keep communication open, clear, and free of technical jargon, with regular updates from kickoff through launch.",
    },
];

interface AboutProps {
    reviewCount?: number;
    averageRating?: number;
}

export function About({ reviewCount = 0, averageRating = 0 }: AboutProps = {}) {
    return (
        <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:px-10 md:py-32 lg:px-16">
            <div className="mb-12 flex flex-col gap-4 border-b border-border pb-6 md:mb-16 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">01 / Approach</p>
                    <h2 className="font-display text-4xl leading-none tracking-[-0.03em] md:text-6xl">Design meets Engineering</h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">A practical, collaborative process for turning complex ideas into useful products that teams can maintain and grow.</p>
            </div>
            <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-4 md:grid-rows-2">
                {/* Why Choose Me — Values Card */}
                <div
                    className="relative col-span-1 flex flex-col overflow-hidden bg-card p-8 transition-colors duration-300 hover:bg-muted md:col-span-2 md:row-span-2 group"
                >
                    <div>
                        <div className="mb-6 flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                            <HandShakeIcon className="h-5 w-5" />
                        </div>
                        <h3 className="mb-2 text-3xl font-bold tracking-tight">Why Choose Me</h3>
                        <p className="text-muted-foreground text-sm mb-8">More than code: a partner who listens, plans, builds, tests, and stays available after the first release.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                        {VALUES.map((value) => (
                            <div key={value.title} className="flex flex-col gap-3 border-t border-border/70 py-4 pr-3 transition-colors duration-300 hover:bg-muted">
                                <div className="flex h-8 w-8 items-center justify-center border border-border bg-background">
                                    <value.icon className="h-4 w-4 text-foreground" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-foreground text-sm mb-1">{value.title}</h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed">{value.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tech Stack Card */}
                <div
                    className="col-span-1 bg-card p-8 transition-colors duration-300 hover:bg-muted md:col-span-2 group"
                >
                    <div className="flex justify-between items-start mb-8">
                        <div className="flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                            <CpuIcon className="h-5 w-5" />
                        </div>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight mb-6">Core Technologies</h3>
                    <div className="flex flex-wrap gap-3">
                        {TECH_STACK.map((tech) => (
                            <div key={tech.name} className="flex items-center gap-2 border-b border-border/70 py-2 pr-4 transition-colors hover:text-foreground">
                                <span aria-hidden="true" className="h-4 w-4 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url(${tech.icon})` }} />
                                <span className="text-xs font-semibold tracking-wide text-muted-foreground">
                                    {tech.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Achievement Card */}
                <div
                    className="col-span-1 flex flex-col justify-between bg-card p-8 transition-colors duration-300 hover:bg-muted group"
                >
                    <GlobeIcon className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-foreground" />
                    <div>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                            <span className="mr-2 font-display text-5xl text-foreground">10+</span>
                            <span className="font-bold uppercase tracking-widest">production apps, according to Wendev&apos;s <a className="text-foreground underline" href="/work">public project portfolio</a> (2026)</span>
                        </p>
                    </div>
                </div>

                {/* Links Card */}
                <div
                    className="col-span-1 flex flex-col justify-center bg-card p-8 transition-colors duration-300 hover:bg-muted"
                >
                    <div className="space-y-6">
                        <a href="https://github.com/wendevlife" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group text-muted-foreground hover:text-foreground transition-colors">
                            <span className="font-semibold tracking-wide">GitHub</span>
                            <AltArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>
                        <div className="w-full h-px bg-border" />
                        <a href="https://linkedin.com/in/wendevlife" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group text-muted-foreground hover:text-foreground transition-colors">
                            <span className="font-semibold tracking-wide">LinkedIn</span>
                            <AltArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>
                        <div className="w-full h-px bg-border" />
                        <a href="https://www.facebook.com/WenDevLife" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group text-muted-foreground hover:text-foreground transition-colors">
                            <span className="font-semibold tracking-wide">Facebook</span>
                            <AltArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>
                    </div>
                </div>
            </div>
            <section className="mt-16 grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="about-wendev-heading">
                <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">About Wendev</p>
                    <h3 id="about-wendev-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Software that makes business simpler.</h3>
                </div>
                <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                    <p>Wendev is the independent development practice of Frouen Medina Jr., a full-stack developer based in the Philippines. I help businesses turn complex ideas into dependable digital products that are easier to use, maintain, and grow. Wendev has delivered 10+ production apps, according to the <a className="text-foreground underline" href="/work">public project portfolio</a> (2026).</p>
                    <figure className="border-l border-accent pl-5">
                        <blockquote className="font-display text-xl leading-snug tracking-[-0.01em] text-foreground md:text-2xl">
                            &ldquo;I listen first, build second. Every feature starts with a written goal, so scope stays honest and nothing gets built just because it looks impressive.&rdquo;
                        </blockquote>
                        <figcaption className="mt-3 text-xs text-muted-foreground">
                            &mdash; Frouen Medina Jr., full-stack developer at Wendev, explains the approach behind every engagement.
                        </figcaption>
                    </figure>
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <h4 className="mb-2 font-semibold text-foreground">What does Wendev build?</h4>
                            <p>Responsive websites, internal tools, mobile apps, and AI-enabled workflows for teams that need practical software they can maintain without a large engineering department.</p>
                        </div>
                        <div>
                            <h4 className="mb-2 font-semibold text-foreground">How does a project start?</h4>
                            <p>We begin with your goals, constraints, and users, then shape the smallest useful solution before expanding it, so the first release proves value before the budget grows.</p>
                            <ol className="mt-4 list-decimal space-y-1 pl-5 text-xs">
                                <li>Define the users and desired outcome.</li>
                                <li>Choose the smallest useful first release.</li>
                                <li>Build, review, test, and improve.</li>
                                <li>Launch, monitor, and refine with real feedback.</li>
                            </ol>
                        </div>
                    </div>
                    <div className="text-xs">
                        <p><strong className="text-foreground">Primary location:</strong> Philippines. <strong className="text-foreground">Project focus:</strong> web, mobile, and AI-enabled products for teams that need practical, maintainable software.</p>
                    </div>
                    <dl className="grid gap-3 sm:grid-cols-2">
                        <div><dt className="font-semibold text-foreground">Web</dt><dd>React, Next.js, Node.js</dd></div>
                        <div><dt className="font-semibold text-foreground">Mobile</dt><dd>Flutter, Kotlin, Swift</dd></div>
                        <div><dt className="font-semibold text-foreground">AI</dt><dd>Python, TensorFlow, data workflows</dd></div>
                        <div><dt className="font-semibold text-foreground">Cloud</dt><dd>Firebase, Supabase, Docker</dd></div>
                    </dl>
                </div>
            </section>
            <section className="mt-16 border-t border-border pt-12" aria-labelledby="key-takeaways-heading">
                <div className="max-w-2xl">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">Summary</p>
                    <h3 id="key-takeaways-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Key takeaways</h3>
                    <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2">
                        <li>Wendev is led by Frouen Medina Jr., a full-stack developer in the Philippines.</li>
                        <li>The practice builds web, mobile, internal, and AI-enabled products.</li>
                        <li>Projects begin with goals, users, constraints, and a focused first release.</li>
                        <li>Technology choices follow the product needs, budget, and long-term maintenance plan.</li>
                    </ul>
                </div>
            </section>
            <section className="mt-16 border-t border-border pt-12" aria-labelledby="trust-heading">
                <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">Trust &amp; proof</p>
                        <h3 id="trust-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Evidence you can review.</h3>
                    </div>
                    <div>
                        <p className="text-sm leading-relaxed text-muted-foreground">Trust should come from verifiable work and clear expectations. Review the public project portfolio, read the published client reviews and testimonials, or open the CV and certifications archive before deciding whether Wendev is the right fit. The review section is moderated, so only approved feedback appears on the page.</p>
                        <ul className="mt-6 grid gap-3 text-sm font-semibold sm:grid-cols-3">
                            <li><a className="underline underline-offset-4" href="/work">Public work</a></li>
                            <li><Link className="underline underline-offset-4" href="/#reviews">Client reviews</Link></li>
                            <li><a className="underline underline-offset-4" href="https://drive.google.com/drive/u/2/folders/1E0Syh-hwKiPOon_cfONmJ9wIWMHWqGH8" target="_blank" rel="noopener noreferrer">CV &amp; certifications</a></li>
                        </ul>
                    </div>
                </div>
            </section>
            <section className="mt-16 border-t border-border pt-12" aria-labelledby="at-a-glance-heading">
                <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">At a glance</p>
                        <h2 id="at-a-glance-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Wendev in numbers.</h2>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">We reviewed our own public project portfolio and the approved reviews published on this site. Our data shows the figures below; they are not external estimates. The review count and average rating update as new feedback is approved.</p>
                    </div>
                    <div>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-sm">
                                <caption className="sr-only">Wendev project data at a glance</caption>
                                <thead>
                                    <tr className="border-b border-border text-xs uppercase tracking-[0.14em] text-muted-foreground">
                                        <th scope="col" className="py-3 pr-4 font-semibold">Measure</th>
                                        <th scope="col" className="py-3 pr-4 font-semibold">Value</th>
                                        <th scope="col" className="py-3 font-semibold">Source</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Production apps shipped", "10+ apps", "Public project portfolio"],
                                        ["Core technologies in active use", `${TECH_STACK.length} technologies`, "Tech stack listed above"],
                                        ["Product platforms", "3 platforms", "Web, mobile, and AI-enabled"],
                                        ["Delivery steps", "4 steps", "Define, scope, build, launch"],
                                        ["Review moderation", "100% manual approval", "No review appears before approval"],
                                        ...(reviewCount > 0
                                            ? [
                                                ["Published client reviews", `${reviewCount} reviews`, "Approved reviews on this page"],
                                                ["Average client rating", `${averageRating.toFixed(1)} / 5`, "Same approved reviews"],
                                            ]
                                            : []),
                                    ].map(([measure, value, source]) => (
                                        <tr key={measure} className="border-b border-border/70">
                                            <th scope="row" className="py-3 pr-4 font-semibold text-foreground">{measure}</th>
                                            <td className="py-3 pr-4 text-muted-foreground">{value}</td>
                                            <td className="py-3 text-xs text-muted-foreground">{source}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 text-xs text-muted-foreground">Data reviewed <time dateTime="2026-12-05">5 December 2026</time>.</p>
                    </div>
                </div>
            </section>
            <section className="mt-16 border-t border-border pt-12" aria-labelledby="fit-heading">
                <div className="mb-8 max-w-2xl">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">Choosing the right fit</p>
                    <h2 id="fit-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Wendev vs. a larger agency</h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Both models can work. The difference is who does the work, how decisions are made, and how quickly scope can change when the product teaches you something new.</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                        <caption className="sr-only">Comparison of Wendev and a larger agency</caption>
                        <thead>
                            <tr className="border-b border-border text-xs uppercase tracking-[0.14em] text-muted-foreground">
                                <th scope="col" className="py-3 pr-4 font-semibold">Consideration</th>
                                <th scope="col" className="py-3 pr-4 font-semibold">Wendev</th>
                                <th scope="col" className="py-3 font-semibold">Larger agency</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border/70">
                                <th scope="row" className="py-3 pr-4 font-semibold text-foreground">Who builds the work</th>
                                <td className="py-3 pr-4 text-muted-foreground">Frouen, end to end</td>
                                <td className="py-3 text-muted-foreground">A larger team with handoffs</td>
                            </tr>
                            <tr className="border-b border-border/70">
                                <th scope="row" className="py-3 pr-4 font-semibold text-foreground">Communication</th>
                                <td className="py-3 pr-4 text-muted-foreground">Direct, one decision-maker</td>
                                <td className="py-3 text-muted-foreground">Account managers and multiple contacts</td>
                            </tr>
                            <tr className="border-b border-border/70">
                                <th scope="row" className="py-3 pr-4 font-semibold text-foreground">Cost structure</th>
                                <td className="py-3 pr-4 text-muted-foreground">One focused engagement</td>
                                <td className="py-3 text-muted-foreground">Coordination and sales overhead</td>
                            </tr>
                            <tr>
                                <th scope="row" className="py-3 pr-4 font-semibold text-foreground">Best fit</th>
                                <td className="py-3 pr-4 text-muted-foreground">Teams that need a working first release fast</td>
                                <td className="py-3 text-muted-foreground">Programs that need many specialists at once</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">This comparison describes the typical tradeoffs of each model, not a guarantee for every project; the right fit depends on scope, timeline, and the team you already have.</p>
            </section>
            <section className="faq mt-16 border-t border-border pt-12" aria-labelledby="faq-heading">
                <div className="mb-8 max-w-2xl">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">FAQ / Start here</p>
                    <h3 id="faq-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Questions clients ask before we build.</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">These answers explain how Wendev approaches web, mobile, and AI-enabled product work. Every engagement is shaped around the project, so the right solution depends on your users, timeline, and constraints.</p>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                    <details className="border border-border bg-card p-5" open>
                        <summary className="cursor-pointer font-semibold text-foreground">What services does Wendev provide?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Wendev provides full-stack web development, mobile app development, internal tools, and AI-enabled workflows. I can help with product discovery, interface implementation, backend services, integrations, and launch support.</p>
                    </details>
                    <details className="border border-border bg-card p-5">
                        <summary className="cursor-pointer font-semibold text-foreground">How long does a project take?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Timeline depends on scope, content readiness, integrations, and review cycles. We start by defining a small, useful first release; however, a larger platform or regulated workflow needs more planning and testing.</p>
                    </details>
                    <details className="border border-border bg-card p-5">
                        <summary className="cursor-pointer font-semibold text-foreground">Which technologies do you use?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Common choices include Next.js, React, Node.js, Flutter, Python, Firebase, Supabase, PostgreSQL, and Docker. The technology is selected according to the product requirements rather than forcing every project into one stack.</p>
                    </details>
                    <details className="border border-border bg-card p-5">
                        <summary className="cursor-pointer font-semibold text-foreground">How can I start a project?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Send a short description of your goals, users, desired outcome, and timing through the <a className="text-foreground underline" href="/contact">contact page</a>. I will review the context and reply with practical next steps.</p>
                    </details>
                </div>
            </section>
        </section>
    );
}
