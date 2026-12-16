import Link from 'next/link';
export default function NotFound() {
  return <section className="mx-auto max-w-4xl px-6 py-24"><p className="text-emerald-200">404</p><h1 className="my-4 text-4xl font-bold text-white">Page not found</h1><p className="text-gray-300">This page may have moved or is no longer available.</p><Link className="mt-6 inline-block text-emerald-200 underline" href="/projects/">Explore our projects</Link></section>;
}
