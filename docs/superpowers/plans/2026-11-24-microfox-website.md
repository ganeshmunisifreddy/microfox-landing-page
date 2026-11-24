# Microfox Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the "launching soon" placeholder with the one-page Microfox company site in the approved "Faceted Fox" direction, including a working Resend contact form.

**Architecture:** Next.js App Router page composed of section components with co-located CSS Modules. All copy and facts live in one content module. Pure logic (fox geometry/lighting, enquiry validation, email building, enquiry handling) lives in `src/lib/` and is unit-tested with Vitest. The contact form is a Server Action with progressive enhancement; the only other client JS is the fox's pointer lighting.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, CSS Modules, `next/font/google` (Geologica), `resend`, Vitest 5 + Testing Library + jsdom.

**Spec:** `docs/superpowers/specs/2026-11-24-microfox-landing-page-design.md` (read it before starting). Visual bar: `docs/superpowers/specs/assets/2026-11-24-faceted-fox-mockup.html` (open in a browser). Product facts: `PRODUCT.md`. Visual direction contract: `.impeccable/surfaces/src-app-page-tsx.md`.

## Global Constraints

- No Tailwind, no component library, no animation library. Only new runtime dependency: `resend`.
- Keep `next.config.mjs` `experimental.agentUpgrade: "security"`; keep `engines.node: "24.x"`.
- The local shell exports `NODE_ENV=development`, which breaks `next build`. Always build with `env -u NODE_ENV npm run build`.
- Product name is "Hapo". The string "Bizzz" must never appear in `src/`.
- Only these facts may appear: Microfox Technologies Private Limited; Bangalore/Bengaluru, India; builds and runs Hapo; client Village Delivery (uses Hapo); `contact@microfox.co`; CIN `U58200TS2024PTC182485`; office "3rd Floor, Evolve Work Studio, Raj Pinnacle, Plot no. 7F, behind RXDX Hospital, Doddanakundi Industrial Area 2, EPIP Zone, Brookefield, Bengaluru, Karnataka 560048"; site `https://microfox.co`.
- Banned visual devices (spec §2, craft floor): eyebrow/kicker labels above headings, gradient text, decorative glow blobs, equal icon-card grids as page structure, emoji/unicode as icons, colored side borders > 1px.
- Tokens (spec §6.2): ground `#0B0C10`, raised `#121419`, hairline `rgba(244,242,238,0.08)`, text `#F4F2EE`, muted `#A9ADB8`, fox `#FF6701`, amber `#FE9D02`, easing `cubic-bezier(0.16, 1, 0.3, 1)`.
- Footer year computed per request (keep `await connection()` in `page.tsx`).
- Every task ends green on: `npm test`, `npm run lint`.

## Review Focus

1. **Visitor double-clicks "Send message"** → only one submission in flight; the button is disabled and reads "Sending…" while pending. Test: Task 7 `disables submit while pending`.
2. **Resend is configured but rejects the send (unverified domain, bad key)** → visitor sees the error state with a `mailto:contact@microfox.co` link and their typed values intact; never a success message. Test: Task 3 `returns error with values when send fails`.
3. **Name or company containing line breaks or very long text** → subject stays one line and bounded; nothing is dropped from the body. Test: Task 2 `subject collapses newlines and caps length`.
4. **Email typed with spaces or capitals ("  Jane@Acme.COM ")** → accepted and normalised (trimmed; reply-to keeps the address as typed minus whitespace). Test: Task 2 `trims and accepts mixed-case email`.
5. **Bot posts the form directly without the timing field, or a tampered one** → silently treated as spam (fake success, nothing sent), while a real no-JS visitor (field rendered by the server) still gets through. Test: Task 2 `treats missing or non-numeric startedAt as spam` and Task 3 `spam returns success without sending`.

---

### Task 1: Test tooling and content module

**Files:**
- Modify: `package.json` (add `"test": "vitest run"`, `"test:watch": "vitest"`)
- Create: `vitest.config.mts`, `vitest.setup.ts`
- Create: `src/content/site.ts`
- Test: `src/content/site.test.ts`

**Interfaces:**
- Produces (`src/content/site.ts`):
  - `export const site: { legalName: string; shortName: 'Microfox'; url: 'https://microfox.co'; email: 'contact@microfox.co'; cin: string; officeAddress: string; city: 'Bengaluru, India' }`
  - `export type Service = { id: string; name: string; description: string; tag?: string }`
  - `export const services: Service[]` (the five from spec §5, ids `web`, `mobile`, `saas`, `ai`, `cloud`; `saas` has `tag: 'the same playbook we run on Hapo'`)
  - `export const hero`, `export const proof`, `export const servicesIntro`, `export const hapo: { heading; body: string[]; url: string | null }` (url `null`), `export const steps: { name: string; description: string }[]` (4), `export const techLine: string`, `export const contactCopy: { heading; replyPromise: 'We reply within one business day.'; privacy: 'We only use your details to reply to your enquiry.' }`
  - All copy verbatim from spec §5.

- [ ] **Step 1: Install dev dependencies**

Run: `npm i -D vitest@^5 @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event`
Expected: installs without peer-dependency errors.

- [ ] **Step 2: Add Vitest config**

`vitest.config.mts`: `@vitejs/plugin-react`, `environment: 'jsdom'`, `setupFiles: ['./vitest.setup.ts']`, resolve alias `@` → `./src`, `include: ['src/**/*.test.{ts,tsx}']`. `vitest.setup.ts` imports `@testing-library/jest-dom/vitest` and installs a default `window.matchMedia` stub (every query `matches: false`) that tests can override.

- [ ] **Step 3: Write the failing test**

```ts
// src/content/site.test.ts
import { site, services, hapo, steps, contactCopy } from './site';
it('uses the public contact email and real legal facts', () => {
  expect(site.email).toBe('contact@microfox.co');
  expect(site.cin).toBe('U58200TS2024PTC182485');
  expect(site.officeAddress).toContain('Brookefield, Bengaluru, Karnataka 560048');
  expect(site.url).toBe('https://microfox.co');
});
it('lists the five placeholder services with SaaS tagged', () => {
  expect(services.map(s => s.id)).toEqual(['web', 'mobile', 'saas', 'ai', 'cloud']);
  expect(services.find(s => s.id === 'saas')?.tag).toBe('the same playbook we run on Hapo');
});
it('has no Hapo URL yet and four steps', () => {
  expect(hapo.url).toBeNull();
  expect(steps).toHaveLength(4);
  expect(contactCopy.privacy).toBe('We only use your details to reply to your enquiry.');
});
it('never uses the old product name', () => {
  expect(JSON.stringify({ site, services, hapo, steps, contactCopy })).not.toMatch(/bizzz/i);
});
```

- [ ] **Step 4: Run to verify it fails** — `npm test` → FAIL, cannot resolve `./site`.
- [ ] **Step 5: Create `src/content/site.ts`** with the interfaces above and spec §5 copy verbatim.
- [ ] **Step 6: Run** `npm test && npm run lint` → all PASS.
- [ ] **Step 7: Commit** — `git add package.json package-lock.json vitest.config.mts vitest.setup.ts src/content && git commit -m "chore: add vitest and site content module"`

---

### Task 2: Enquiry validation and email builder

**Files:**
- Create: `src/lib/contact/types.ts`, `src/lib/contact/validate.ts`, `src/lib/contact/email.ts`
- Test: `src/lib/contact/validate.test.ts`, `src/lib/contact/email.test.ts`

**Interfaces:**
- Produces (`types.ts`):
  - `type EnquiryField = 'name' | 'email' | 'company' | 'service' | 'message'`
  - `type EnquiryValues = Record<EnquiryField, string>` (raw, as typed)
  - `type Enquiry = { name: string; email: string; company?: string; service?: string; message: string }`
  - `type FieldErrors = Partial<Record<EnquiryField, string>>`
  - `type ContactState = { status: 'idle' } | { status: 'success'; name: string; email: string } | { status: 'invalid'; errors: FieldErrors; values: EnquiryValues } | { status: 'error'; values: EnquiryValues }`
- Produces (`validate.ts`): `MIN_FILL_MS = 3000`; `validateEnquiry(form: FormData, now: number): { kind: 'spam' } | { kind: 'invalid'; errors: FieldErrors; values: EnquiryValues } | { kind: 'ok'; enquiry: Enquiry; values: EnquiryValues }`. Reads fields `name`, `email`, `company`, `service`, `message`, honeypot `website`, timing `startedAt` (ms epoch string).
- Produces (`email.ts`): `buildEnquiryEmail(e: Enquiry, submittedAt: Date): { subject: string; text: string }`

Rules: trim all values. Spam if `website` non-empty, or `startedAt` missing/non-numeric, or `now - startedAt < MIN_FILL_MS`. `name` required, ≤ 100 chars; `email` required, matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, ≤ 254; `company` optional ≤ 100; `service` optional, kept only if it equals a `services[].name` or `"Something else"`; `message` 20–5000 chars. Error copy (exact): name → "Please tell us your name.", email → "Please enter a valid email address.", message short → "Please add a few more details (at least 20 characters).", message long → "Please keep your message under 5,000 characters.", name/company too long → "Please keep this under 100 characters.". Email is plain text only (no HTML part), so no HTML escaping is needed.

- [ ] **Step 1: Write failing tests** (helper `fd(overrides)` builds a valid FormData with `startedAt: String(now - 10_000)`):
  - `accepts a valid enquiry` → `kind: 'ok'`, `enquiry.company` undefined when blank.
  - `trims and accepts mixed-case email` → input `'  Jane@Acme.COM '` → `enquiry.email === 'Jane@Acme.COM'`.
  - `flags each required field with the exact copy` → empty name/email/message produce the three messages above; `values` echo the raw input.
  - `rejects message shorter than 20 and longer than 5000`.
  - `drops unknown service values` → `service: 'Hacking'` → `enquiry.service` undefined.
  - `treats honeypot as spam`, `treats fast submissions as spam` (`now - 1000`), `treats missing or non-numeric startedAt as spam`.
  - `subject collapses newlines and caps length` → name `'Jane\r\nBcc: x'`, company `'Acme'` → subject has no `\r`/`\n`, starts `'New enquiry from Jane Bcc: x (Acme)'`; a 300-char name yields subject ≤ 150 chars.
  - `body lists every field and IST time` → text contains each value, `'Service: Something else'`, and `'IST'`; company omitted shows `'Company: —'`.
- [ ] **Step 2: Run** `npm test` → FAIL (modules missing).
- [ ] **Step 3: Implement** `types.ts`, `validateEnquiry`, `buildEnquiryEmail` (time via `Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })` + `' IST'`; subject whitespace runs collapsed to one space, truncated to 150 chars).
- [ ] **Step 4: Run** `npm test && npm run lint` → PASS.
- [ ] **Step 5: Commit** — `git commit -m "feat: add enquiry validation and email builder"` (add the files).

---

### Task 3: Contact config, enquiry handler and Server Action

**Files:**
- Create: `src/lib/contact/config.ts`, `src/lib/contact/handle.ts`, `src/app/actions/contact.ts`
- Test: `src/lib/contact/config.test.ts`, `src/lib/contact/handle.test.ts`
- Modify: `package.json` (add `resend`), create `.env.example`

**Interfaces:**
- Consumes: Task 2 `validateEnquiry`, `buildEnquiryEmail`, `ContactState`, `EnquiryValues`; Task 1 `site.email`.
- Produces (`config.ts`): `type ContactConfig = { apiKey: string; from: string; to: string }`; `getContactConfig(env: Record<string, string | undefined> = process.env): ContactConfig | null` — `null` unless `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` are non-empty; `to` = `CONTACT_TO_EMAIL` or `site.email`.
- Produces (`handle.ts`): `type SendFn = (cfg: ContactConfig, mail: { subject: string; text: string; replyTo: string }) => Promise<{ ok: boolean }>`; `handleEnquiry(form: FormData, deps: { config: ContactConfig | null; send: SendFn; now: number }): Promise<ContactState>`; `resendSend: SendFn` (uses `new Resend(cfg.apiKey).emails.send({ from, to, subject, text, replyTo })`, ok = no `error`; catches throws → `{ ok: false }`).
- Produces (`src/app/actions/contact.ts`, `'use server'`): `sendEnquiry(prev: ContactState, form: FormData): Promise<ContactState>` → `handleEnquiry(form, { config: getContactConfig(), send: resendSend, now: Date.now() })`.

Behaviour: spam → `{ status: 'success', name, email }` with nothing sent; invalid → `invalid`; `config === null` → `console.error` the enquiry and return `{ status: 'error', values }`; send `ok: false` → `console.error` and `error`; send ok → `success`.

- [ ] **Step 1: Install** `npm i resend`.
- [ ] **Step 2: Write failing tests** (`send` is `vi.fn()`):
  - config: `returns null without api key or from`, `defaults to to contact@microfox.co`, `uses CONTACT_TO_EMAIL when set`.
  - handle: `sends once with reply-to and returns success` (assert `send` called once with `replyTo: 'jane@acme.com'` and subject starting `New enquiry from Jane`); `spam returns success without sending`; `returns invalid without sending`; `returns error with values when send fails` (`send` resolves `{ ok: false }` → `status: 'error'`, `values.message` equals input); `never reports success without config` (`config: null`, `send` not called, `status: 'error'`).
- [ ] **Step 3: Run** `npm test` → FAIL.
- [ ] **Step 4: Implement** config, handler, `resendSend`, Server Action. `.env.example` lists `RESEND_API_KEY=`, `CONTACT_FROM_EMAIL="Microfox Website <website@microfox.co>"`, `CONTACT_TO_EMAIL=contact@microfox.co`. Confirm `.env*.local` is gitignored.
- [ ] **Step 5: Run** `npm test && npm run lint` → PASS.
- [ ] **Step 6: Commit** — `git commit -m "feat: add Resend contact server action"`.

---

### Task 4: Fox geometry, lighting and fox components

**Files:**
- Create: `src/lib/fox/geometry.ts`, `src/components/fox/FoxMark.tsx`, `src/components/fox/FacetedFox.tsx`, `src/components/fox/FacetedFox.module.css`, `src/app/icon.svg`
- Test: `src/lib/fox/geometry.test.ts`, `src/components/fox/FacetedFox.test.tsx`

This is the single place a future logo swap touches (spec §3).

**Interfaces:**
- Produces (`geometry.ts`): `type Vec3 = [number, number, number]`; `type Facet = { points: string; normal: Vec3; centroid: [number, number] }`; `FOX_VIEWBOX = { width: 600, height: 530 }`; `DEFAULT_LIGHT = { x: 210, y: 90 }`; `FACET_RAMP: [number, number, number][]` = `#220C04, #6E2604, #D64E00, #FF6701, #FE9D02, #FFD696` at stops `[0, .22, .45, .62, .82, 1]`; `buildFacets(): Facet[]`; `facetFill(f: Facet, light: { x: number; y: number }): string` (returns `rgb(r,g,b)`).
- Produces (`FoxMark.tsx`): `FoxMark({ className?: string; title?: string })` — the logo's three paths (viewBox `420 108 178 154`), `aria-hidden` unless `title` given.
- Produces (`FacetedFox.tsx`, `'use client'`): `FacetedFox({ label: string; interactive?: boolean; className?: string })` — renders all facets server-side lit by `DEFAULT_LIGHT`; when `interactive` and `matchMedia('(pointer: fine)')` and not `prefers-reduced-motion`, a window `pointermove` listener eases the light toward the pointer (factor 0.08 per frame via `requestAnimationFrame`) and writes `fill` attributes through refs (no React re-render per frame). Removes listeners on unmount.

Geometry and lighting algorithm (copy from the mockup's script, `docs/superpowers/specs/assets/2026-11-24-faceted-fox-mockup.html`): vertex table `V` and triangle list `T` exactly as there; normal = cross product flipped to `z > 0`, normalised; light vector `[light.x - cx, light.y - cy, 420]`; intensity `0.14 + Math.max(0, n·l̂) ** 1.5 * 0.98`, clamped to 0..1, mapped through the ramp. Facet stroke `#0B0C10`, width 3.5, round joins.

- [ ] **Step 1: Write failing tests**:
  - `builds 20 facets with unit normals facing the viewer` (`length 20`, `|n| ≈ 1`, `n[2] > 0`).
  - `facets facing the light are brighter` (compute luminance of `facetFill` for a facet with the light directly over its centroid vs. far opposite → first is greater).
  - `facetFill returns an rgb() colour within the ramp` (regex `/^rgb\(\d+,\d+,\d+\)$/`).
  - `FacetedFox renders 20 polygons and an accessible name` (`getByRole('img', { name: 'Microfox faceted fox' })`, 20 `polygon`s, each with a `fill`).
  - `does not animate under reduced motion` (stub `matchMedia` → reduced; dispatch `pointermove`; fills unchanged).
- [ ] **Step 2: Run** `npm test` → FAIL.
- [ ] **Step 3: Implement** geometry, `FoxMark`, `FacetedFox` (+ CSS: wrapper `aspect-ratio: 600 / 530`, warm spill pseudo-element as in mockup), and `src/app/icon.svg` (the three logo paths on transparent, viewBox `420 108 178 154`).
- [ ] **Step 4: Run** `npm test && npm run lint` → PASS.
- [ ] **Step 5: Commit** — `git commit -m "feat: add faceted fox geometry and components"`.

---

### Task 5: Design foundation, layout and metadata

**Files:**
- Modify: `src/app/layout.tsx`, `src/app/globals.css`
- Create: `src/components/ui/Button.tsx`, `src/components/ui/Button.module.css`
- Delete: `src/app/page.module.css`, `public/launch.svg`
- Modify: `src/app/page.tsx` (temporary: keep `await connection()`, render an empty `<main>` so the build passes until Task 6)
- Test: `src/components/ui/Button.test.tsx`

**Interfaces:**
- Produces: CSS custom properties on `:root` named `--ink`, `--ink-2`, `--line`, `--text`, `--muted`, `--fox`, `--amber`, `--ease`, `--gutter` (40px; 20px under 900px), `--maxw` (1320px), `--font-sans` (from next/font variable).
- Produces: `Button({ href: string; variant?: 'primary' | 'ghost'; size?: 'md' | 'sm'; children; withArrow?: boolean })` → an `<a>` with the cut-corner clip-path from the mockup; arrow is an inline SVG (not a glyph).

- [ ] **Step 1: Write failing test** — `Button renders a link with variant class and arrow svg` (`getByRole('link', { name: /start a project/i })` has `href="#contact"`, contains an `svg` when `withArrow`).
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement**:
  - `layout.tsx`: `Geologica({ subsets: ['latin'], axes: ['SHRP'], variable: '--font-sans', display: 'swap' })`; `metadata` with `metadataBase: new URL('https://microfox.co')`, title "Microfox Technologies: software built like a product", description = hero lede, `alternates.canonical: '/'`, `openGraph` (siteName, locale `en_IN`, type `website`); `viewport.themeColor: '#0B0C10'`; Organization JSON-LD `<script type="application/ld+json">` built from `site` (legalName, url, email, address with `streetAddress` = office address, `addressLocality: 'Bengaluru'`, `addressRegion: 'Karnataka'`, `postalCode: '560048'`, `addressCountry: 'IN'`).
  - `globals.css`: reset, tokens, `color-scheme: dark`, body bg/text, `::selection` (fox bg, ink text), `:focus-visible` (2px amber, 3px offset), themed scrollbar, `scroll-behavior: smooth` unless reduced motion, `scroll-margin-top` for anchored sections (sticky nav height).
- [ ] **Step 4: Run** `npm test && npm run lint && env -u NODE_ENV npm run build` → PASS.
- [ ] **Step 5: Commit** — `git commit -m "feat: add design tokens, font, metadata and button"`.

---

### Task 6: Page sections (Nav, Hero, Services, Hapo, How we work, Footer)

**Files:**
- Create (each with co-located `.module.css`): `src/components/sections/Nav.tsx`, `Hero.tsx`, `Services.tsx`, `Hapo.tsx`, `HowWeWork.tsx`, `Footer.tsx`
- Modify: `src/app/page.tsx` (compose; Contact slot added in Task 7)
- Test: `src/components/sections/sections.test.tsx`

**Interfaces:**
- Consumes: Task 1 content, Task 4 `FoxMark`/`FacetedFox`, Task 5 `Button` and tokens.
- Produces: `Nav()`, `Hero()`, `Services()`, `Hapo()`, `HowWeWork()`, `Footer({ year: number })`. Section ids: `services`, `hapo`, `how-we-work` (Contact in Task 7 owns `contact`).

Layout per spec §5–§6 and the mockup: Nav sticky with translucent ink background on scroll; links hidden under 900px except "Contact us". Hero two columns (fox right; fox first and ≤ 360px wide under 900px), H1 with `<em>` amber phrase, proof row under a hairline. Services as a typographic index (`<ul>` rows: triangle shard, name, description; hover flips shard and tints name amber), last row "Something else? Tell us what you need →" linking `#contact`. Hapo: heading/body from content, panel = `<FacetedFox interactive={false} label="Hapo" />` on raised background; render a "Visit Hapo" `Button` only when `hapo.url` is non-null. How we work: ordered list of 4 steps with numbers (sequence carries meaning), tech line as plain text. Footer: legal name with `©{year}`, "Office" label + address, "CIN: …", email `mailto:`, in-page links. No eyebrow labels anywhere.

- [ ] **Step 1: Write failing tests**:
  - `hero shows headline, primary action to #contact and true proof` (text "our own product.", link "Start a project" `href="#contact"`, "Village Delivery", "Hapo, in production").
  - `services lists five rows plus the something-else row linking to contact`.
  - `hapo hides the visit link while url is null`.
  - `how we work renders four ordered steps`.
  - `footer shows year, CIN, office address and email` (`Footer year={2031}` → "© 2031", "U58200TS2024PTC182485", "Brookefield", link `mailto:contact@microfox.co`, label "Office").
  - `no section renders the old product name` (render all → `document.body.textContent` not matching `/bizzz/i`).
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** the six sections and compose `page.tsx` (`await connection(); const year = new Date().getFullYear();`).
- [ ] **Step 4: Run** `npm test && npm run lint && env -u NODE_ENV npm run build` → PASS.
- [ ] **Step 5: Visual check** — `env -u NODE_ENV npm run build && npm start`, screenshot `/` at 1440×900 and 390×844 (Chrome headless; for narrow widths render inside a 390px iframe because headless windows have a ~500px minimum). Compare hero and services to the mockup; no horizontal scroll at 375px.
- [ ] **Step 6: Commit** — `git commit -m "feat: add page sections in faceted fox direction"`.

---

### Task 7: Contact section and form

**Files:**
- Create: `src/components/sections/Contact.tsx`, `src/components/contact/ContactForm.tsx`, `src/components/contact/ContactForm.module.css`, `src/components/sections/Contact.module.css`
- Modify: `src/app/page.tsx` (insert `<Contact />` before `Footer`)
- Test: `src/components/contact/ContactForm.test.tsx`, `src/components/sections/Contact.test.tsx`

**Interfaces:**
- Consumes: Task 3 `sendEnquiry`, `getContactConfig`; Task 2 `ContactState`; Task 1 `services`, `contactCopy`, `site`.
- Produces: `Contact()` (server component, `id="contact"`): if `getContactConfig()` is `null`, renders the fallback panel "Email us at contact@microfox.co" (`mailto:`) instead of the form; otherwise renders `<ContactForm startedAt={Date.now()} />` plus the heading, reply promise, email link and office city.
- Produces: `ContactForm({ startedAt: number; action?: typeof sendEnquiry })` (`'use client'`, `useActionState(action ?? sendEnquiry, { status: 'idle' })`). The `action` prop exists for tests.

Form: visible `<label>`s; fields `name`, `email` (`type="email"`, `autoComplete="email"`), `company`, `service` (`<select>`: blank "Choose one (optional)", each service name, "Something else"), `message` (`<textarea>`, `minLength` 20, `maxLength` 5000); hidden `startedAt`; honeypot `website` visually hidden, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden`. Errors render under each field with `aria-describedby` + `aria-invalid`; on `invalid`/`error`, inputs use `defaultValue` from `state.values` (form keyed by state so values re-seed). Status region `aria-live="polite"`. Success replaces the form with "Thanks, {name}. We'll reply to {email} within one business day." Error shows "Couldn't send your message. Please email contact@microfox.co directly." with mailto link. Submit "Send message", disabled + "Sending…" while `isPending`. Privacy line under the button from `contactCopy.privacy`. Fields styled as in the mockup but with labels above (no placeholder-only labels); focus ring amber.

- [ ] **Step 1: Write failing tests** (pass a fake `action` built with `vi.fn`):
  - `renders labelled fields and privacy line` (`getByLabelText('Name')`, `'Work email'`, `'Company'`, `'What do you need?'`, `'Message'`; privacy copy present; honeypot not reachable by role).
  - `shows field errors and keeps typed values` (action resolves `invalid` with `errors.email` → message under email, `aria-invalid="true"`, name input keeps value).
  - `shows success message with name and email`.
  - `shows error with mailto fallback`.
  - `disables submit while pending` (action returns a promise resolved later; after click button is disabled with text "Sending…").
  - `Contact renders fallback panel when not configured` (mock `getContactConfig` → `null`; mailto present; no form).
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** `Contact`, `ContactForm`, styles; wire into `page.tsx`.
- [ ] **Step 4: Run** `npm test && npm run lint && env -u NODE_ENV npm run build` → PASS.
- [ ] **Step 5: Manual check** — with no env vars, `/` shows the fallback panel. With a `.env.local` containing a dummy `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`, the form renders; submitting with JS disabled (Chrome DevTools) round-trips and shows the error state (dummy key), values preserved.
- [ ] **Step 6: Commit** — `git commit -m "feat: add contact section with progressive-enhancement form"`.

---

### Task 8: Open Graph image and release verification

**Files:**
- Create: `src/app/opengraph-image.tsx` (`next/og` `ImageResponse`, 1200×630: ink background, the faceted fox lit by `DEFAULT_LIGHT` on the right as inline SVG polygons from `buildFacets`/`facetFill`, headline left in white/amber, "microfox.co" bottom-left)
- Modify: `README.md` (what the site is, `npm run dev`, `npm test`, `env -u NODE_ENV npm run build`, the three env vars and the Resend fallback)

**Interfaces:**
- Consumes: Task 4 `buildFacets`, `facetFill`, `DEFAULT_LIGHT`; Task 1 `hero`.

- [ ] **Step 1: Implement** the OG image and README.
- [ ] **Step 2: Run** `npm test && npm run lint && env -u NODE_ENV npm run build` → PASS; `curl -s localhost:3000/opengraph-image -o /tmp/og.png` after `npm start` → a 1200×630 PNG (check with `sips -g pixelWidth -g pixelHeight`).
- [ ] **Step 3: Batched inspection round** (one round, fix everything found in one batch, at most one confirm round): screenshots at 375, 768, 1440; keyboard tab through nav → hero buttons → services → form (focus visible everywhere); `prefers-reduced-motion` emulation (fox static); contrast spot-check of muted text and button text; run `"/Users/ganesh/.claude/plugins/cache/impeccable/impeccable/4.5.0/skills/impeccable/scripts/impeccable" detect --json src` and fix real findings; run through `references/pro-rules.md`-style checks from ui-ux-pro-max (no emoji icons, cursor pointer, 150–300ms transitions, 375/768/1024/1440); Lighthouse mobile on the production build (`npx lighthouse http://localhost:3000 --preset=perf --form-factor=mobile` and the accessibility category) targeting ≥ 95 performance and 100 accessibility.
- [ ] **Step 4: Domain check (read-only)** — `curl -sI https://microfox.co | head -5`; report whether it is served by Vercel (`server: Vercel`). Do not change DNS or Vercel settings.
- [ ] **Step 5: Live form check (only once the user reports Resend is configured)** — with real env vars in `.env.local`, submit a test enquiry and confirm it arrives at contact@microfox.co with reply-to set to the test address. If Resend isn't ready yet, note it as pending in the hand-off.
- [ ] **Step 6: Commit** — `git commit -m "feat: add open graph image and readme"`.

---

### Task 9: Impeccable finish review and DESIGN.md

**Files:**
- Create: `DESIGN.md` (+ sidecar the documenter produces)

Discharges the direction contract's FINISH line in `.impeccable/surfaces/src-app-page-tsx.md`.

- [ ] **Step 1: Finish review** — dispatch the `impeccable:impeccable-finish-reviewer` agent with the surface brief, the approved mockup path and the running site; apply its material fixes in one batch; re-run `npm test && npm run lint && env -u NODE_ENV npm run build`.
- [ ] **Step 2: Document** — dispatch `impeccable:impeccable-documenter` to write `DESIGN.md` from the built site.
- [ ] **Step 3: Commit** — `git add DESIGN.md .impeccable && git commit -m "docs: record design system and finish review"`.
