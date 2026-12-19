import type { MetadataRoute } from 'next';

// https://auroraborewells.in/sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://auroraborewells.in/',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages: { en: 'https://auroraborewells.in/', te: 'https://auroraborewells.in/te' } },
    },
    {
      url: 'https://auroraborewells.in/te',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages: { en: 'https://auroraborewells.in/', te: 'https://auroraborewells.in/te' } },
    },
  ];
}
