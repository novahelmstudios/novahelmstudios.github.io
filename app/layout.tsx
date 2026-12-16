import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { site } from '@/lib/site';
import './globals.css';

const inter = localFont({ src: [
  { path: '../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2', weight: '400' },
  { path: '../node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2', weight: '600' },
  { path: '../node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2', weight: '700' },
], variable: '--font-inter', display: 'swap' });
export const metadata: Metadata = {
  metadataBase: new URL(site.url), applicationName: site.name,
  title: { default: site.name, template: `%s | ${site.name}` },
  manifest: '/manifest.json',
  icons: { icon: '/icon1.png', apple: '/apple-icon.png' },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
};
export const viewport: Viewport = { themeColor: '#0f172a' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={inter.variable}><body className="min-h-screen flex flex-col antialiased">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Navbar /><main id="main-content" tabIndex={-1} className="flex-1">{children}</main><Footer />
  </body></html>;
}
