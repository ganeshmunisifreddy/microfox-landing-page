# Microfox company website: design

Date: 2026-11-24
Status: approved and built. **Amended 2026-11-24:** enquiry email moved from Resend to Brevo (see §7).
Product context: `PRODUCT.md` (project root). Approved visual reference: `docs/superpowers/specs/assets/2026-11-24-faceted-fox-mockup.html` (open it in a browser; it is the bar for hero and services).

## 1. Intent

Replace the current "launching soon" placeholder (`src/app/page.tsx`) with the real website for **Microfox Technologies Private Limited**, a professional-services and product company in Bangalore, India.

**Who it's for:** businesses looking for an outside team to build software for them.
**What success looks like:** they trust Microfox enough by the end of the page to send an enquiry through the contact form.

**Positioning (confirmed):** Microfox is a services team that also builds and runs its own SaaS, **Hapo**, so clients get product thinking, not just code. Services lead; Hapo is proof that supports the services pitch.

## 2. Goals, non-goals, anti-goals

**Goals**
- A single, premium-feeling page in the approved "Faceted Fox" direction that leads a visitor from "what do they do" to "contact them".
- A working contact form that delivers every enquiry to `contact@microfox.co` via Resend.
- Fast, accessible and correct on phones (375px) through wide desktops (1440px+).

**Non-goals (this round)**
- Hapo's own website, pricing or sign-up. Hapo gets its own site later.
- Blog, careers page, case-study pages, CMS, multiple languages, analytics, cookie banner, light theme.
- A CRM or database for leads; email delivery is the system of record.

**Anti-goals (failure even if it "works")**
- Invented proof: fake client logos, testimonials, metrics, team size, founding year, awards. Only true facts appear (see §5).
- The template look the user rejected: equal-size icon cards as the page structure, eyebrow/kicker labels above headings, gradient text, decorative glow blobs, stock illustration.
- A contact form that can lose a message silently, or that only works with JavaScript off/on.
- Heavy JavaScript for decoration. The lit fox is the one signature interaction.

## 3. Constraints

- Existing stack stays: **Next.js 16 (App Router), React 19, TypeScript, CSS Modules**, ESLint 9 flat config, Node 24.x, deployed on **Vercel**. No Tailwind, no component library, no animation library.
- `next.config.mjs` keeps `experimental.agentUpgrade: "security"`.
- Footer year must be computed per request, not at build time (prior bug fix in `c1572b2`; keep the `connection()` approach or an equivalent that stays correct).
- Logo source: `assets/logo.svg` (1024×576 presentation card on a light background). Brand colours: fox orange `#FF6701`, amber `#FE9D02`; wordmark subline brown `#846D5D → #714807`. **The user confirmed this logo for now but is still exploring new logos** (see `assets/brand/`, not adopted). Keep all fox geometry (nav mark, hero fox, Hapo panel, favicon, OG image) in one module so a future logo swap touches one place.
- Production URL: **https://microfox.co** (use for `metadataBase`, canonical, OG and JSON-LD). Deploys go through the existing Vercel project from `main`; whether the domain is already attached in Vercel is unconfirmed, so the plan ends with a check, not a DNS change.
- Resend requires a verified sending domain. The sender will be an address on `microfox.co`; the domain owner must add Resend's DNS records before the form works in production.

## 4. Approaches considered

| | Approach | Trade-off | Verdict |
|---|---|---|---|
| **A** | Current Next.js setup, hand-built CSS Modules with design tokens, fox as inline SVG plus one small client script for lighting, contact via a Server Action calling the Resend SDK | Error/validation states written by hand | **Chosen by the user.** Fastest page, exact match to the approved mockup, least to maintain |
| B | Add Tailwind CSS + shadcn/ui | Faster form scaffolding, but the bespoke design would restyle most components anyway; two more dependencies to keep updated | Rejected |
| C | A + GSAP/Motion for scroll choreography on every section | More JS to ship and maintain; conflicts with "one signature moment" | Rejected |

## 5. Content

All copy below is the starting text; the services list and Hapo description are **placeholders the user will correct**. Keep them in one content module (e.g. `src/content/site.ts`) so the user can edit them without touching layout code.

**Facts that may appear:** Microfox Technologies Private Limited; Bangalore, India; builds and runs Hapo; client **Village Delivery** (agreed to be named; uses Hapo); contact email `contact@microfox.co`; CIN `U58200TS2024PTC182485`; address "3rd Floor, Evolve Work Studio, Raj Pinnacle, Plot no. 7F, behind RXDX Hospital, Doddanakundi Industrial Area 2, EPIP Zone, Brookefield, Bengaluru, Karnataka 560048". Nothing else factual may be added without the user.

**Name rule:** the product is "Hapo". Never use its old name "Bizzz".

### Page sections, in order

1. **Nav** (sticky). Fox mark + "MICROFOX" wordmark (links to top); links: Services, Hapo, How we work; primary button "Contact us" → `#contact`. On mobile: mark + wordmark + "Contact us" only (no hamburger needed for three in-page links).
2. **Hero.**
   - H1: "We build your software like it's **our own product.**" (emphasised phrase in amber, by colour and weight; no gradient text).
   - Lede: "Because we ship one too. Web, mobile and SaaS engineering from the Bangalore team behind Hapo."
   - Buttons: "Start a project →" (primary, → `#contact`), "See what we build" (secondary, → `#services`).
   - Proof row: "Our own product / **Hapo, in production**", "Trusted by / **Village Delivery**", "Based in / **Bangalore, India**".
   - Right side: the faceted fox (see §6.3).
3. **Services** (`#services`). H2 "What we build for clients" + intro "We think like product owners, not ticket-takers. We take a project from the first sketch to a running product, then stay to improve it." Typographic index (rows, not cards):
   - Custom web applications: Portals, dashboards and internal tools, from design to launch.
   - Mobile apps: iOS and Android with React Native, from one codebase.
   - SaaS product engineering: Idea to MVP to scale, built to be run, not just delivered. (Tagged "the same playbook we run on Hapo".)
   - AI integration: LLM features, assistants and automation inside your product.
   - Cloud & DevOps: CI/CD, monitoring and cost cleanup on AWS, GCP or Vercel.
   - Final row: "Something else? Tell us what you need →" → `#contact`.
4. **Hapo** (`#hapo`). H2 "We build Hapo, our own SaaS." Body: placeholder one-liner ("Hapo is our SaaS product; more about it soon.") + "Running our own product in production is why we care about what clients care about: uptime, speed and shipping." + "Village Delivery runs on Hapo." No outbound link yet (Hapo's site doesn't exist); leave a clearly marked spot in the content module for a future URL, rendered only when set. Visual: a large faceted panel derived from the fox geometry instead of a screenshot (no Hapo screenshots exist).
5. **How we work** (`#how-we-work`). H2 "From first call to launch, and after." A four-step sequence (the order carries meaning, so step numbers are allowed here): Discover (a free call to understand the problem, scope and budget) → Design (clickable designs and an agreed plan before any code) → Build (weekly demos, so you see progress as it happens) → Support (launch, monitoring and ongoing improvements). Below: "Tech we work with: React · Next.js · React Native · Node.js · Python · PostgreSQL · AWS · OpenAI / Claude" as plain text (no logo wall).
6. **Contact** (`#contact`). H2 "Tell us about your project." Line: "We reply within one business day." (user to confirm, see §9). Email shown as a `mailto:` link; the office address. The form (§7).
7. **Footer.** "© {current year} Microfox Technologies Private Limited", the full address (labelled "Office", not "Registered office", since the CIN's state code is TS and the registered-office status of this address is unconfirmed), "CIN: U58200TS2024PTC182485", email `contact@microfox.co`, and a repeat of the in-page links.

## 6. Visual design (the "Faceted Fox" world)

The approved mockup is the reference for hero and services; extend the same world to the other sections.

### 6.1 Direction contract (summary)
- **Thesis:** the brand's own geometry is the architecture. The fox's flat folded planes, lit warm out of the dark, replace the generic "headline over glow + card grid".
- **Own world:** near-black ground, fox-orange/amber light on faceted planes, crisp dark gaps between facets (as in the logo), cut-corner buttons, big sharp-cornered type. Orange appears only on the fox, key emphasis and actions.
- **Story:** see real proof fast (Hapo, Village Delivery), understand the services, believe the product mindset, contact.
- **First viewport:** headline left, lit fox right (stacked fox-first on phones), primary action visible without scrolling at 1440×900 and 390×844.
- **Signature interaction:** facet lighting follows the pointer (§6.3). Everything else stays calm.

### 6.2 Tokens
- Colours: ground `#0B0C10`, raised `#121419`, hairline `rgba(244,242,238,0.08)`, text `#F4F2EE`, muted `#A9ADB8`, fox `#FF6701`, amber `#FE9D02`, facet ramp `#220C04 → #6E2604 → #D64E00 → #FF6701 → #FE9D02 → #FFD696`.
- Type: **Geologica** via `next/font/google` (variable, with the `SHRP` axis). Display weights 750–800 with `SHRP` 100; body 350–400 with `SHRP` 0. Replaces Raleway.
- Buttons: cut top-right and bottom-left corners (clip-path), primary fox-orange with dark text, hover to amber + 2px lift.
- Easing `cubic-bezier(0.16, 1, 0.3, 1)`; hover transitions 200–300ms.
- Theme browser surfaces too: `::selection`, focus rings (amber, 2px, offset), `color-scheme: dark`, scrollbar.

### 6.3 The faceted fox
- An SVG built from the logo's three planes (two ears + diamond face), subdivided into ~20 triangles with dark gaps; each vertex has a height so each facet has a surface normal. Geometry as in the mockup's script.
- Lighting: facet colour = ramp(ambient + diffuse) from a light positioned at the pointer; smoothed with `requestAnimationFrame` easing; a soft warm light spill under the fox shifts slightly with it.
- Server-render the fox with a fixed default light so it looks finished before JS loads (no flash, no layout shift); hydrate a small client component only for pointer lighting.
- `prefers-reduced-motion` or no fine pointer (touch): fixed light, no animation.
- Reuse the same geometry/lighting at smaller scale for the Hapo panel and as the favicon.

### 6.4 Layout and responsiveness
- Max content width ~1320px; side gutters 40px desktop, 20px mobile; no horizontal scroll at 375px.
- Section rhythm: generous vertical spacing (~112px desktop / ~80px mobile), hairline dividers between sections.
- Breakpoint around 900px: hero stacks fox-first; services index becomes name + description stacked.

## 7. Contact form

**Fields** (visible labels, not placeholder-only):
- Name: required.
- Work email: required, valid email.
- Company: optional.
- What do you need?: optional select; options = the service names + "Something else".
- Message: required, 20–5000 characters.
- Hidden honeypot field (e.g. "website"); submissions that fill it are dropped silently with a fake success.
- Under the submit button: "We only use your details to reply to your enquiry." (builder's call, pending the user's read of this doc).

**Behaviour**
- Implemented as a **Server Action** with progressive enhancement: works without client JS (full post + re-render), and with JS shows inline states via `useActionState`.
- Server-side validation is the authority; errors render next to the offending field and preserve what the user typed.
- States: idle → submitting (button disabled, "Sending…") → success (form replaced by "Thanks, {name}. We'll reply to {email} within one business day.") or error ("Couldn't send your message. Please email contact@microfox.co directly." with a mailto link; inputs kept).
- Abuse limits: honeypot + reject submissions made <3s after render (timestamp in a hidden field) + message length caps. No CAPTCHA in this round.

**Delivery (Brevo; amended 2026-11-24, originally Resend)**
- Microfox already sends mail for `microfox.co` through Brevo, so the form uses Brevo's transactional API (`POST https://api.brevo.com/v3/smtp/email`, plain `fetch` with a 10s timeout, no SDK) instead of adding a Resend account and DNS records. Env: `BREVO_API_KEY`, `CONTACT_FROM_EMAIL` (a Brevo-verified sender), optional `CONTACT_TO_EMAIL`. Where the original Resend text below names Resend, read Brevo.

**Original delivery notes (Resend)**
- `resend` npm package, server-only.
- Env vars (Vercel + `.env.local`, never committed): `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (= `contact@microfox.co`), `CONTACT_FROM_EMAIL` (e.g. `Microfox Website <website@microfox.co>`).
- Email: subject "New enquiry from {name} ({company})", `reply_to` = the visitor's email, plain-text body listing all fields + submitted-at time (IST). HTML escaping on all user input.
- **Not-configured fallback:** when `RESEND_API_KEY` / `CONTACT_FROM_EMAIL` are absent at request time, the Contact section renders a plain "Email us at contact@microfox.co" panel (mailto) instead of the form, so the page never launches with a broken contact path. Resend setup is in progress (user, 2026-11-24); the form appears automatically once the env vars exist.
- The action must never report success without a successful Resend response; on a Resend failure it logs server-side and returns the error state.

## 8. Technical notes

- Replace `src/app/page.tsx`, `page.module.css`, `globals.css`; delete `public/launch.svg`. Split sections into components under `src/components/` with co-located CSS Modules.
- Brand assets: derive `FoxMark` (React SVG component from the logo's three paths) and `src/app/icon.svg` (favicon) from `assets/logo.svg`; keep the original file.
- Metadata: title "Microfox Technologies: software built like a product", description from the lede, Open Graph image (static or `next/og`) showing the fox and headline, `lang="en"`, Organization JSON-LD (legal name, full postal address, email, url `https://microfox.co`).
- Accessibility: WCAG AA contrast (checked: muted `#A9ADB8` on `#0B0C10` ≈ 8.6:1; dark text on `#FF6701` buttons ≥ 4.5:1), keyboard focus visible everywhere, fox SVG has an accessible name, form errors linked with `aria-describedby`, success/error announced via `aria-live`.
- Performance: no client JS except the fox lighting and the form's enhanced states; fonts via `next/font` (self-hosted, `display: swap`); target Lighthouse ≥ 95 performance and 100 accessibility on mobile.
- Verification before done: `npm run lint`, `npm run build` (note: the local shell has `NODE_ENV=development` set, which breaks `next build`; unset it for builds), visual check at 375 / 768 / 1440, a real test submission reaching `contact@microfox.co` once Resend is configured, and the Impeccable detector over changed UI files.

## 9. Open items for the user (content, not blocking the build)

- Correct the placeholder services list.
- Write Hapo's one-line description (and its URL when the site exists).
- Confirm the promise "We reply within one business day."
- Verify `microfox.co` in Resend (DNS records), create the API key, and add the three env vars in Vercel (in progress today).
- Confirm the privacy line under the form.

## 10. Left to the builder

Component boundaries and file names, exact spacing values within the stated rhythm, exact facet geometry refinements for the Hapo panel, OG image method, how the 3-second timing check is encoded, and test tooling for the form validation logic.
