import type { MetadataRoute } from 'next';
import { absolute, routes, isPreview } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return isPreview ? [] : routes.map(path => ({ url: absolute(path) }));
}
