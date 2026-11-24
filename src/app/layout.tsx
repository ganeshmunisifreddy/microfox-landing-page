import type { Metadata, Viewport } from 'next';
import { Geologica } from 'next/font/google';
import { hero, site } from '@/content/site';
import './globals.css';

const geologica = Geologica({
  subsets: ['latin'],
  axes: ['SHRP'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: 'Microfox Technologies: software built like a product',
  description: hero.lede,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.legalName,
    locale: 'en_IN',
    url: '/',
    title: 'Microfox Technologies: software built like a product',
    description: hero.lede,
  },
};

export const viewport: Viewport = {
  themeColor: '#0B0C10',
  colorScheme: 'dark',
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Microfox Technologies',
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  logo: `${site.url}/icon.svg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      '3rd Floor, Evolve Work Studio, Raj Pinnacle, Plot no. 7F, behind RXDX Hospital, Doddanakundi Industrial Area 2, EPIP Zone, Brookefield',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560048',
    addressCountry: 'IN',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geologica.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          // Static, trusted object; no user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
