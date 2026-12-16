import Link from 'next/link';
import { notFound } from 'next/navigation';
import { absolute, jsonLd, pageMetadata, projects, site } from '@/lib/site';
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return pageMetadata(`${project.title} — ${project.category}`, project.description, `/projects/${slug}`, slug);
}
export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  const schema = {
    '@context': 'https://schema.org', '@type': 'VideoGame', '@id': `${absolute(`/projects/${slug}`)}#game`,
    name: project.title, description: project.description, genre: project.category,
    url: absolute(`/projects/${slug}`), image: `${site.url}/social/${slug}.png`,
    author: { '@id': `${site.url}/#organization` }, sameAs: [project.destination],
  };
  return <section className="mx-auto w-full max-w-4xl px-6 py-12 sm:py-20">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
    <Link href="/projects/" className="text-emerald-200 underline underline-offset-4">← All projects</Link>
    <p className="mt-8 text-sm text-emerald-200">{project.category}</p>
    <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{project.title}</h1>
    <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/85 p-6 sm:p-8">
      {slug === 'stillness-below' && <img src="/stillness-below-title-840.webp" alt="Stillness Below" width="840" height="294" className="mb-8 h-auto w-full max-w-lg" />}
      <p className="text-lg leading-8 text-gray-200">{project.premise}</p>
      <dl className="my-8 grid gap-6 sm:grid-cols-2"><div><dt className="text-sm text-gray-400">Status</dt><dd className="mt-1 text-white">{project.status}</dd></div><div><dt className="text-sm text-gray-400">Engine</dt><dd className="mt-1 text-white">Unreal Engine 5</dd></div></dl>
      {slug === 'stillness-below' && <><h2 className="text-xl font-semibold text-white">Planned experience</h2><p className="mt-3 leading-7 text-gray-300">Tension-driven storytelling, environmental and sound-based horror, exploration and puzzles. These features are planned and may change during development. A release date has not been announced.</p></>}
      <a href={project.destination} className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-emerald-300 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-200">{project.action} ↗</a>
    </div>
    <p className="mt-8 text-gray-300">Press or project inquiries? <Link href="/contact/" className="text-emerald-200 underline">Contact the studio</Link>.</p>
  </section>;
}
