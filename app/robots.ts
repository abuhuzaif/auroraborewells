import type { MetadataRoute } from 'next';

// https://auroraborewells.in/robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://auroraborewells.in/sitemap.xml',
    host: 'https://auroraborewells.in',
  };
}
