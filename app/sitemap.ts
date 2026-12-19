import type { MetadataRoute } from 'next';

// https://auroraborewells.in/sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://auroraborewells.in/', lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
  ];
}
