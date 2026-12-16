import Link from 'next/link';
import { pageMetadata, projects } from '@/lib/site';
export const metadata = pageMetadata('Our projects', 'Explore Stillness Below, a psychological horror game in development, and BadBot, an Unreal Engine drone shooter project by NovaHelm Studios.', '/projects');
export default function Projects() {
  return <section className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-20">
    <h1 className="text-4xl font-bold text-white">Our projects</h1>
    <p className="mt-4 max-w-2xl leading-7 text-gray-200">Explore our current horror game and Unreal Engine work.</p>
    <div className="mt-10 grid gap-6 md:grid-cols-2">{projects.map(project => <article key={project.slug} className="flex flex-col rounded-2xl border border-white/10 bg-slate-950/85 p-6 sm:p-8">
      <p className="text-sm text-emerald-200">{project.category}</p><h2 className="mt-3 text-2xl font-bold text-white">{project.title}</h2>
      <p className="mt-4 flex-1 leading-7 text-gray-200">{project.description}</p><p className="mt-6 text-sm text-gray-300">{project.status}</p>
      <Link href={`/projects/${project.slug}/`} className="mt-4 inline-flex min-h-11 items-center text-emerald-200 underline underline-offset-4">Explore {project.title} →</Link>
    </article>)}</div>
  </section>;
}
