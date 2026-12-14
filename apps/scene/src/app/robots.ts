import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/lib/seo';

const isPreview =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production';

// /search and /saved stay crawlable on purpose: both pages set
// `robots: { index: false }`, and Google can only read that tag on a page it
// may crawl. Disallowing them left linked URLs as "Blocked by robots.txt".
const robots = (): MetadataRoute.Robots => ({
  rules: {
    allow: isPreview ? undefined : '/',
    disallow: isPreview ? '/' : ['/api/'],
    userAgent: '*',
  },
  sitemap: new URL('/sitemap.xml', SITE_URL).href,
});

export default robots;
