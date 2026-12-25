import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { GOLD_COUNTRIES } from '@/lib/gold';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const addRoute = (slug: string) => {
    const arUrl = slug ? `${siteConfig.baseUrl}/${slug}/` : `${siteConfig.baseUrl}/`;
    const enUrl = slug ? `${siteConfig.baseUrl}/en/${slug}/` : `${siteConfig.baseUrl}/en/`;
    const languages = { ar: arUrl, en: enUrl, 'x-default': arUrl };

    entries.push(
      { url: arUrl, alternates: { languages } },
      { url: enUrl, alternates: { languages } },
    );
  };

  addRoute('');
  for (const tool of siteConfig.tools) {
    addRoute(tool.slug);
  }

  addRoute('end-of-service/uae');
  addRoute('end-of-service/saudi');
  for (const country of Object.keys(GOLD_COUNTRIES)) {
    addRoute(`gold-price/${country}`);
  }

  // The other birth-year pages remain available through year navigation.
  // This is the birth-year page with demonstrated search demand in Search Console.
  addRoute('age-calculator/born-1995');

  for (let year = 1440; year <= 1455; year++) {
    addRoute(`hijri-calendar/${year}`);
  }

  for (const page of siteConfig.siteLinks) {
    addRoute(page.key);
  }

  return entries;
}
