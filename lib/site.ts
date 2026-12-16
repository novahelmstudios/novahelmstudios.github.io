import type { Metadata } from 'next';

export const site = {
  name: 'NovaHelm Studios',
  url: 'https://novahelmstudios.com',
  email: 'contact@novahelmstudios.com',
};
export const isPreview = process.env.SITE_ENV === 'preview';
export const absolute = (path: string) => `${site.url}${path === '/' ? '/' : `${path.replace(/\/$/, '')}/`}`;
export function pageMetadata(title: string, description: string, path: string, image = 'studio'): Metadata {
  const fullTitle = path === '/' ? title : `${title} | ${site.name}`;
  const images = [{ url: `/social/${image}.png`, width: 1200, height: 630, alt: `${title} — ${site.name}` }];
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: absolute(path) },
    openGraph: { type: 'website', locale: 'en_US', siteName: site.name, title: fullTitle, description, url: absolute(path), images },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: images.map(i => ({ url: i.url, alt: i.alt })) },
    robots: { index: !isPreview, follow: !isPreview },
  };
}
export const projects = [
  {
    slug: 'stillness-below', title: 'Stillness Below', category: 'Psychological survival horror',
    description: 'Stillness Below is an atmospheric psychological survival horror game in development at NovaHelm Studios, built in Unreal Engine 5.',
    premise: 'Enter the abandoned St. Mercy Hospital, searching for your missing sister Sarah. Explore an unsettling place where silence conceals what happened.',
    status: 'In development',
    destination: 'https://novahelmstudios.itch.io/stillness-below', action: 'Follow on itch.io',
  },
  {
    slug: 'badbot', title: 'BadBot', category: 'Drone shooter',
    description: 'BadBot is an Unreal Engine 5 drone shooter project from NovaHelm Studios, featuring enemy AI, homing missiles and boss battles.',
    premise: 'Explore a combat-focused Unreal Engine project built around drone encounters, enemy AI and homing missiles.',
    status: 'Release status unannounced',
    destination: 'https://github.com/novahelmstudios/badbot', action: 'View repository',
  },
];
export const routes = ['/', '/about', '/projects', '/studio', '/careers', '/contact', ...projects.map(p => `/projects/${p.slug}`)];
export function jsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, '\\u003c'); }
