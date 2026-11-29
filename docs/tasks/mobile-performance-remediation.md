# Improve mobile portfolio performance and accessibility

Raise the mobile Lighthouse baseline from **81 Performance / 89 Accessibility / 96 Best Practices** by removing unnecessary critical-path work, server-rendering primary content, and fixing the reported accessibility defects.

## Baseline

| Metric | Current | Target |
|---|---:|---:|
| Performance | 81 | 90+ |
| Accessibility | 89 | 95+ |
| Best Practices | 96 | 100 |
| SEO | 100 | Maintain 100 |
| FCP | 0.9 s | Maintain or improve |
| LCP | 2.6 s | <= 2.5 s |
| TBT | 610 ms | < 200 ms |
| CLS | 0.032 | <= 0.05 |

Test profile: Lighthouse 13.6.0, emulated Moto G Power, Slow 4G, initial mobile page load.

## Chunk 1 — Put primary content in the initial HTML

- [ ] Fetch shared portfolio content once in the server-rendered page path.
- [ ] Pass content to Navbar, Hero, Footer, and Contact instead of issuing duplicate `/api/content` requests.
- [ ] Use ISR with a 60-second revalidation window so admin updates remain timely.
- [ ] Ensure the hero heading and LCP asset are discoverable without waiting for client JavaScript.

**Acceptance criteria**

- The initial HTML contains the hero heading and primary content.
- A page load does not issue four duplicate `/api/content` requests.
- Content updates appear within approximately 60 seconds.

## Chunk 2 — Defer below-the-fold JavaScript

- [ ] Replace eager `LazySections` mounting with viewport-gated loading using `IntersectionObserver`.
- [ ] Reserve section space or use stable placeholders to avoid layout shifts.
- [ ] Load Projects, Reviews, Contact, and ChatBot only near interaction or viewport entry.
- [ ] Keep reCAPTCHA off the critical path and load it only when the contact flow needs it.
- [ ] Do not render reCAPTCHA when the public site key is missing.

**Acceptance criteria**

- Below-the-fold feature bundles are absent from the initial route payload where practical.
- No `Missing required parameters: sitekey` console error occurs.
- CLS remains at or below 0.05.

## Chunk 3 — Move visual motion off the main thread

- [ ] Replace large blurred Framer Motion loops with CSS transform/opacity animation or static mobile variants.
- [ ] Remove the hero `filter: blur(...)` reveal on mobile.
- [ ] Replace Navbar `max-width` and padding animation with composited transforms or discrete states.
- [ ] Honor `prefers-reduced-motion` across continuous and entrance animations.

**Acceptance criteria**

- No non-composited animation audit failures remain for the changed elements.
- Navbar scrolling does not trigger continuous layout work.
- Mobile TBT is below 200 ms in the target Lighthouse profile.

## Chunk 4 — Fix accessibility and semantic defects

- [ ] Add accessible names to the mobile menu, rating stars, lightbox controls, chat launcher, chat close, and chat send buttons.
- [ ] Correct the Reviews heading hierarchy so levels do not skip.
- [ ] Remove the duplicate `id="about"` landmark.
- [ ] Increase muted foreground contrast until text meets WCAG AA.
- [ ] Verify identical links expose consistent purposes.

**Acceptance criteria**

- Lighthouse reports no unnamed-button, heading-order, duplicate-landmark, or contrast failures.
- All interactive controls have meaningful accessible names.
- Keyboard and screen-reader navigation preserve the intended interaction order.

## Chunk 5 — Optimize assets and verify the release

- [ ] Compress or replace oversized assets, beginning with the approximately 1.38 MB navy logo.
- [ ] Prevent hidden theme-specific images from being requested unnecessarily.
- [ ] Run production build, lint, and focused tests after each implementation chunk.
- [ ] Re-run mobile Lighthouse three times and record the median results.
- [ ] Confirm the browser console is clean during the audited page load.

**Definition of done**

- Performance is 90 or higher on the median mobile Lighthouse run.
- Accessibility is 95 or higher, Best Practices is 100, and SEO remains 100.
- LCP is 2.5 seconds or less, TBT is below 200 ms, and CLS is 0.05 or less.
- Before/after Lighthouse evidence is attached to the implementation PR.

## Scope boundaries

- Preserve the current visual identity and content-management workflow.
- Do not redesign sections unless a visual change is required for accessibility or performance.
- Treat WebMCP/ARD/`llms.txt` improvements as a separate task; they do not block this performance remediation.
