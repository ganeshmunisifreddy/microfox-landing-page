// All site copy and company facts live here so they can be edited without touching layout code.
// Only facts confirmed by Microfox may be added (see PRODUCT.md). The product is "Hapo".

export const site = {
  legalName: 'Microfox Technologies Private Limited',
  shortName: 'Microfox',
  url: 'https://microfox.co',
  email: 'contact@microfox.co',
  cin: 'U58200TS2024PTC182485',
  officeAddress:
    '3rd Floor, Evolve Work Studio, Raj Pinnacle, Plot no. 7F, behind RXDX Hospital, Doddanakundi Industrial Area 2, EPIP Zone, Brookefield, Bengaluru, Karnataka 560048',
  city: 'Bangalore, India',
} as const;

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Hapo', href: '#hapo' },
  { label: 'How we work', href: '#how-we-work' },
] as const;

export const hero = {
  headingLead: "We build your software like it's",
  headingEmphasis: 'our own product.',
  lede: 'Because we ship one too. Web, mobile and SaaS engineering from the Bangalore team behind Hapo.',
  primaryCta: { label: 'Start a project', href: '#contact' },
  secondaryCta: { label: 'See what we build', href: '#services' },
} as const;

export const proof = [
  { label: 'Our own product', value: 'Hapo, in production' },
  { label: 'Trusted by', value: 'Village Delivery' },
  { label: 'Based in', value: site.city },
] as const;

export type Service = { id: string; name: string; description: string; tag?: string };

// Placeholder services; Microfox will correct these.
export const services: Service[] = [
  {
    id: 'web',
    name: 'Custom web applications',
    description: 'Portals, dashboards and internal tools, from design to launch.',
  },
  {
    id: 'mobile',
    name: 'Mobile apps',
    description: 'iOS and Android with React Native, from one codebase.',
  },
  {
    id: 'saas',
    name: 'SaaS product engineering',
    description: 'Idea to MVP to scale, built to be run, not just delivered.',
    tag: 'the same playbook we run on Hapo',
  },
  {
    id: 'ai',
    name: 'AI integration',
    description: 'LLM features, assistants and automation inside your product.',
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    description: 'CI/CD, monitoring and cost cleanup on AWS, GCP or Vercel.',
  },
];

export const somethingElse = 'Something else';

export const servicesIntro = {
  heading: 'What we build for clients',
  body: 'We think like product owners, not ticket-takers. We take a project from the first sketch to a running product, then stay to improve it.',
  otherRow: { label: 'Something else?', action: 'Tell us what you need', href: '#contact' },
} as const;

// Hapo facts match hapo.in's own copy (meaning "Make it happen.", decided 2026-11-26; launching soon).
export const hapo: {
  badge: string;
  heading: string;
  lede: string;
  modulesLabel: string;
  modules: string[];
  body: string;
  proof: string;
  tagline: string;
  url: string | null;
} = {
  badge: 'Launching soon',
  heading: 'We build Hapo, our own SaaS.',
  lede: 'Hapo runs orders, deliveries, stock and staff from one place, for delivery businesses in villages and small towns.',
  modulesLabel: 'What Hapo covers',
  modules: ['Store app', 'Orders & payments', 'Deliveries & rider app', 'Warehouse & stock', 'Wholesale', 'Staff & attendance'],
  body: 'Running our own product in production is why we care about what clients care about: uptime, speed and shipping.',
  proof: 'Village Delivery runs on Hapo.',
  tagline: 'Make it happen.',
  // Set to 'https://hapo.in' once that site is live; the "Visit Hapo" link appears automatically.
  url: null,
};

export const howWeWork = {
  heading: 'From first call to launch, and after.',
  techLabel: 'Tech we work with',
};

export const steps = [
  { name: 'Discover', description: 'A free call to understand the problem, scope and budget.' },
  { name: 'Design', description: 'Clickable designs and an agreed plan before any code.' },
  { name: 'Build', description: 'Weekly demos, so you see progress as it happens.' },
  { name: 'Support', description: 'Launch, monitoring and ongoing improvements.' },
] as const;

export const techLine = 'React · Next.js · React Native · Node.js · Python · PostgreSQL · AWS · OpenAI / Claude';

export const contactCopy = {
  heading: 'Tell us about your project.',
  // UNCONFIRMED (spec §9): Microfox has not yet confirmed this promise.
  replyPromise: 'We reply within one business day.',
  privacy: 'We only use your details to reply to your enquiry.',
  fallback: 'Email us at',
} as const;
