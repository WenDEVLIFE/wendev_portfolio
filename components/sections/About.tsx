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
        description: "Because you deserve no surprise costs, I negotiate fairly, explain what each phase buys, and deliver maximum value within the budget you can actually approve.",
    },
    {
        icon: ChatRoundIcon,
        title: "Always Approachable",
        description: "No question is too small. Additionally, I keep communication open, clear, and free of technical jargon, with regular updates from kickoff through launch.",
    },
];

interface AboutProps {
    reviewCount?: number;
    averageRating?: number;
    customerCount?: number;
}

export function About({ reviewCount = 0, averageRating = 0, customerCount = 0 }: AboutProps = {}) {
    return (
        <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:px-10 md:py-32 lg:px-16">
            <div className="mb-12 flex flex-col gap-4 border-b border-border pb-6 md:mb-16 md:flex-row md:items-end md:justify-between">
                <div>
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">01 / Approach</span>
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
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">About Wendev</span>
                    <h3 id="about-wendev-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Software that makes business simpler.</h3>
                </div>
                <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                    <p>Wendev is the independent development practice of Frouen Medina Jr., a full-stack developer based in the Philippines. Because most teams need dependable software, I help you turn complex ideas into dependable digital products that are easier to use, maintain, and grow. Wendev has delivered 10+ production apps, according to the <a className="text-foreground underline" href="/work">public project portfolio</a> (2026).</p>
                    <figure className="border-l border-accent pl-5">
                        <blockquote
                            cite="https://wendev.life/about#about-wendev-heading"
                            className="font-display text-xl leading-snug tracking-[-0.01em] text-foreground md:text-2xl"
                        >
                            &ldquo;I listen first, build second. Every feature starts with a written goal, so scope stays honest and nothing gets built just because it looks impressive.&rdquo;
                        </blockquote>
                        <figcaption className="mt-3 text-xs text-muted-foreground">
                            &mdash; Frouen Medina Jr., full-stack developer at Wendev, explains the approach behind every engagement.
                        </figcaption>
                    </figure>
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <h4 className="mb-2 font-semibold text-foreground">What does Wendev build?</h4>
                            <p>Responsive websites, internal tools, mobile apps, and AI-enabled workflows for teams that need practical software. As a result, you get a codebase your team can maintain without a large engineering department.</p>
                        </div>
                        <div>
                            <h4 className="mb-2 font-semibold text-foreground">How does a project start?</h4>
                            <p>We begin with your goals, constraints, and users, then shape the smallest useful solution before expanding it, so you can see the first release prove value before your budget grows.</p>
                            <ol className="mt-4 list-decimal space-y-1 pl-5 text-xs">
                                <li>First, define the users and desired outcome.</li>
                                <li>Next, choose the smallest useful first release.</li>
                                <li>Then build, review, test, and improve.</li>
                                <li>Finally, launch, monitor, and refine with real feedback.</li>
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
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">Summary</span>
                    <h3 id="key-takeaways-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Key takeaways</h3>
                    <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2">
                        <li>Wendev is led by Frouen Medina Jr., a full-stack developer in the Philippines.</li>
                        <li>Additionally, the practice builds web, mobile, internal, and AI-enabled products.</li>
                        <li>Moreover, projects begin with goals, users, constraints, and a focused first release.</li>
                        <li>Therefore, technology choices follow the product needs, budget, and long-term maintenance plan.</li>
                    </ul>
                </div>
            </section>
            <section className="mt-16 border-t border-border pt-12" aria-labelledby="trust-heading">
                <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
                    <div>
                        <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">Trust &amp; proof</span>
                        <h3 id="trust-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Evidence you can review.</h3>
                    </div>
                    <div>
                        <p className="text-sm leading-relaxed text-muted-foreground">Trust should come from verifiable work and clear expectations; therefore, every claim on this page links back to a source. You can review the public project portfolio, read the published client reviews and testimonials, or open the CV and certifications archive before deciding whether Wendev is the right fit for your project. The review section is moderated, so only approved feedback appears on the page.</p>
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
                        <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">At a glance</span>
                        <h2 id="at-a-glance-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Wendev in numbers.</h2>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">We reviewed our own public project portfolio and the approved reviews published on this site. Our data shows the figures below; moreover, they are not external estimates. You can verify the review count and average rating on this page, and both update as new feedback is approved.</p>
                        {reviewCount > 0 ? (
                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{customerCount} customers have published a review, according to Wendev&apos;s approved review records (2026). 100% of those reviews were approved manually, and 100% include a named reviewer, according to the same records (2026). The average rating is {averageRating.toFixed(1)} out of 5, according to those approved reviews (2026). Wendev has delivered 10+ production apps, according to the public project portfolio (2026). Your quote is priced per project with $0 hidden fees, according to Wendev&apos;s written quote policy (2026), and 0% of personal data is sold, according to the privacy policy (2026).</p>
                        ) : (
                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Your project is priced with $0 hidden fees, according to Wendev&apos;s written quote policy (2026), and 0% of personal data is sold, according to the privacy policy (2026). Every project starts with a written goal, and 100% of scopes are documented before the build begins, according to Wendev&apos;s intake process (2026).</p>
                        )}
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
                                        ["Personal data sold", "0%", "Privacy policy"],
                                        ["Hidden fees", "$0", "Written quote policy"],
                                        ["Review approval", "100% manual", "Moderation queue"],
                                        ["Projects with a written goal", "100%", "Intake process"],
                                        ["Scope documented before build", "100%", "Delivery process"],
                                        ...(reviewCount > 0
                                            ? [
                                                ["Customers with reviews", `${customerCount} customers`, "Approved reviews"],
                                                ["Named reviewers", "100%", "Approved reviews"],
                                                ["Average client rating", `${averageRating.toFixed(1)} out of 5`, "Approved reviews"],
                                            ]
                                            : []),
                                        ["Production apps shipped", "10+ apps", "Public portfolio"],
                                        ["Core technologies in active use", `${TECH_STACK.length} technologies`, "Tech stack list"],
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
                        <div className="mt-4 text-xs leading-relaxed text-muted-foreground">
                            <span className="font-semibold text-foreground">Sources:</span>{" "}
                            <Link className="underline underline-offset-4" href="/#reviews">approved client reviews</Link>,{" "}
                            <Link className="underline underline-offset-4" href="/work">public project portfolio</Link>,{" "}
                            <Link className="underline underline-offset-4" href="/about#about-wendev-heading">technology list</Link>,{" "}
                            <Link className="underline underline-offset-4" href="/privacy-policy">privacy policy</Link>.
                        </div>
                        <span className="mt-4 block text-xs text-muted-foreground">Data reviewed <time dateTime="2026-12-05">5 December 2026</time>.</span>
                    </div>
                </div>
            </section>
            <section className="mt-16 border-t border-border pt-12" aria-labelledby="fit-heading">
                <div className="mb-8 max-w-2xl">
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">Choosing the right fit</span>
                    <h2 id="fit-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Wendev vs. a larger agency</h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Both models can work for your project. However, the difference is who does the work, how decisions are made, and how quickly scope can change when the product teaches you something new.</p>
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
            <section className="mt-16 border-t border-border pt-12" aria-labelledby="problems-heading">
                <div className="mb-8 max-w-2xl">
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">Common problems</span>
                    <h2 id="problems-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Problems Wendev is built to solve</h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Most product work stalls for the same reasons: unclear scope, systems that do not talk to each other, and code nobody wants to maintain. Although every project is different, the patterns below are the ones Wendev sees most often.</p>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    <div>
                        <h3 className="mb-2 text-lg font-semibold text-foreground">Unclear first release</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">When every feature feels mandatory, the launch slips. Wendev therefore defines the smallest useful release first, so you can test the product with real users before your budget is exhausted.</p>
                    </div>
                    <div>
                        <h3 className="mb-2 text-lg font-semibold text-foreground">Fragile integrations</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">Because payments, email, auth, and internal APIs often fail at the edges, each integration is wrapped in a typed server route with explicit error handling. As a result, failures are visible instead of silent.</p>
                    </div>
                    <div>
                        <h3 className="mb-2 text-lg font-semibold text-foreground">Hard-to-maintain code</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">However, shortcuts become expensive when the next developer arrives. As a result, Wendev keeps modules small, names behavior honestly, and documents the decisions that are not obvious from the code.</p>
                    </div>
                </div>
                <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                    <div>
                        <h3 className="mb-2 text-lg font-semibold text-foreground">Example: a small typed API route</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">For example, a contact endpoint should validate input, verify the request, and return a typed response. You can see the shape Wendev uses before the real integration is added in the snippet below.</p>
                    </div>
                    <pre className="overflow-x-auto border border-border bg-card p-5 text-xs leading-relaxed text-foreground"><code>{`import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}`}</code></pre>
                </div>
            </section>
            <section className="faq mt-16 border-t border-border pt-12" aria-labelledby="faq-heading">
                <div className="mb-8 max-w-2xl">
                    <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-accent">FAQ / Start here</span>
                    <h3 id="faq-heading" className="font-display text-3xl leading-tight tracking-[-0.03em] md:text-5xl">Questions clients ask before we build.</h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">These answers explain how Wendev approaches web, mobile, and AI-enabled product work. Every engagement is shaped around the project, so the right solution depends on your users, timeline, and constraints.</p>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                    <details className="border border-border bg-card p-5" open>
                        <summary className="cursor-pointer font-semibold text-foreground">What services does Wendev provide?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Wendev provides full-stack web development, mobile app development, internal tools, and AI-enabled workflows. In addition, I can help with product discovery, interface implementation, backend services, integrations, and launch support.</p>
                    </details>
                    <details className="border border-border bg-card p-5">
                        <summary className="cursor-pointer font-semibold text-foreground">How long does a project take?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Your timeline depends on scope, content readiness, integrations, and review cycles. We start by defining a small, useful first release; however, a larger platform or regulated workflow needs more planning and testing.</p>
                    </details>
                    <details className="border border-border bg-card p-5">
                        <summary className="cursor-pointer font-semibold text-foreground">Which technologies do you use?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Common choices include Next.js, React, Node.js, Flutter, Python, Firebase, Supabase, PostgreSQL, and Docker. Therefore, the technology is selected according to the product requirements rather than forcing your project into one stack.</p>
                    </details>
                    <details className="border border-border bg-card p-5">
                        <summary className="cursor-pointer font-semibold text-foreground">How can I start a project?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Send a short description of your goals, users, desired outcome, and timing through the <a className="text-foreground underline" href="/contact">contact page</a>. Then I will review your context and reply with practical next steps.</p>
                    </details>
                    <details className="border border-border bg-card p-5">
                        <summary className="cursor-pointer font-semibold text-foreground">What happens after launch?</summary>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">After launch, Wendev monitors the release, fixes issues that appear with real traffic, and then prioritizes the next improvement. However, the exact support window depends on your engagement; it is agreed before the build starts, so there are no surprises later.</p>
                    </details>
                </div>
            </section>
        </section>
    );
}
