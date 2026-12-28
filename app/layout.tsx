import type { Metadata, Viewport } from 'next';
import '@fontsource/archivo/400.css';
import '@fontsource/archivo/600.css';
import '@fontsource/archivo/800.css';
import '@fontsource/archivo/900.css';
import '@fontsource/noto-sans-telugu/400.css';
import '@fontsource/noto-sans-telugu/700.css';
import './globals.css';
import { SITE, SOCIAL } from '@/lib/site';
import Splash from '@/components/Splash';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import AiChat from '@/components/AiChat';

const title = `${SITE.fullName} – Borewell drilling in Hyderabad`;
const description = `${SITE.fullName} – ${SITE.rating}★ rated on Justdial, ${SITE.years} years in business. Borewell drilling, old borewell rebore, Robo drilling 6.5 inch, 4.5 inch drilling under roof and 6.5 inch drilling in Hyderabad. Call or WhatsApp for a free quote.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: '/', languages: { en: '/', te: '/te', 'x-default': '/' } },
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
  },
  twitter: { card: 'summary_large_image' },
  keywords: ['borewell drilling Hyderabad', 'borewell contractors Hyderabad', 'borewell rebore Hyderabad', 'robo drilling 6.5 inch', '4.5 inch borewell under roof', 'borewell Serilingampally', 'borewell near me'],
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
  areaServed: [
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'City', name: 'Secunderabad' },
  ],
  priceRange: '₹₹',
  openingHours: 'Mo-Su 06:00-22:00',
  sameAs: SOCIAL.map((s) => s.url).filter(Boolean),
  description,
};

// Decide before first paint: show the splash only when opened as the installed app (once per launch).
const splashScript = `try{var q=location.search.indexOf('splash=1')>-1;var s=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;if(q||(s&&!sessionStorage.getItem('aurora-splash'))){document.documentElement.classList.add('splash-on');sessionStorage.setItem('aurora-splash','1')}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
        <link rel="preload" as="image" href="/hero.webp" />
      </head>
      <body>
        <Splash />
        {children}
        <GoogleAnalytics />
        <AiChat />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
