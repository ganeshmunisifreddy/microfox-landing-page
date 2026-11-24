# Microfox Technologies website

The company site for Microfox Technologies Private Limited (https://microfox.co): a single page in the "Faceted Fox" direction with a contact form that emails enquiries through [Brevo](https://www.brevo.com)'s transactional email API.

- Product and content facts: `PRODUCT.md`
- Design spec: `docs/superpowers/specs/2026-11-24-microfox-landing-page-design.md`
- All copy (services, Hapo, steps, contact text) lives in `src/content/site.ts`
- The fox geometry lives in `src/lib/fox/geometry.ts` (the one place to change when the logo changes)

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit and component tests (Vitest)
npm run lint
env -u NODE_ENV npm run build   # unset NODE_ENV if your shell sets it to "development"
```

Requires Node 24.x.

## Contact form (Brevo)

Set these in Vercel (Project → Settings → Environment Variables) and in `.env.local` for local testing. See `.env.example`.

| Variable | Example | Required |
|---|---|---|
| `BREVO_API_KEY` | `xkeysib-…` (Brevo → SMTP & API → API Keys) | yes |
| `CONTACT_FROM_EMAIL` | `Microfox Website <website@microfox.co>` | yes (must be a verified sender or domain in Brevo) |
| `CONTACT_TO_EMAIL` | `contact@microfox.co` | no (defaults to `contact@microfox.co`) |

Until `BREVO_API_KEY` and `CONTACT_FROM_EMAIL` are set, the contact section shows an "Email us at contact@microfox.co" panel instead of the form. The form appears on the next request after the variables are added (redeploy on Vercel so the new values are picked up).

Enquiries arrive with the visitor's address as reply-to. Spam protection: a hidden honeypot field and a minimum fill time of 3 seconds.
