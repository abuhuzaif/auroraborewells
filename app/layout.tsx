import type { Metadata, Viewport } from 'next';
import '@fontsource/archivo/400.css';
import '@fontsource/archivo/600.css';
import '@fontsource/archivo/800.css';
import '@fontsource/archivo/900.css';
import './globals.css';
import { SITE } from '@/lib/site';

const title = `${SITE.fullName} – Borewell drilling in Hyderabad`;
const description = `${SITE.fullName} – ${SITE.rating}★ rated on Justdial, ${SITE.years} years in business. Borewell drilling, old borewell rebore, Robo drilling 6.5 inch, 4.5 inch drilling under roof and 6.5 inch drilling in Hyderabad. Call or WhatsApp for a free quote.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: '/' },
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icons/icon-192.png', apple: '/icons/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: SITE.name, statusBarStyle: 'black-translucent' },
  openGraph: {
    title: `${SITE.fullName} – ${SITE.rating}★ borewell drilling in Hyderabad`,
    description: 'Robo drilling 6.5", 4.5" drilling under roof, 6.5" drilling and old borewell rebore. Call or WhatsApp for a free quote.',
    url: SITE.url,
    siteName: SITE.name,
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/icons/icon-512.png', width: 512, height: 512 }],
  },
};

export const viewport: Viewport = { themeColor: '#0a2a5e', width: 'device-width', initialScale: 1 };

// Google "local business" info – helps the site show up for "borewell near me"
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE.fullName,
  url: SITE.url,
  telephone: SITE.phoneDisplay.replace(/\s/g, ''),
  image: `${SITE.url}/icons/icon-512.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Gulmohar Park Colony, Serilingampally',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: 'Hyderabad',
  description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
