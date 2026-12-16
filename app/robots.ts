import type { MetadataRoute } from 'next';
import { site, isPreview } from '@/lib/site';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', ...(isPreview ? { disallow: '/' } : { allow: '/' }) }, ...(isPreview ? {} : { sitemap: `${site.url}/sitemap.xml` }) };
}
