import { jsonLd, pageMetadata, site } from '@/lib/site';
import Link from "next/link";
import { Gamepad2, Mail } from "lucide-react";

export default function Home() {
    return (
        <div className="px-4 py-10 sm:px-6 sm:py-16 lg:py-24">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ '@context': 'https://schema.org', '@graph': [
                { '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.name, url: site.url, logo: `${site.url}/web-app-manifest-512x512.png`, email: site.email, sameAs: ['https://novahelmstudios.itch.io/', 'https://www.youtube.com/@NovahelmStudios', 'https://www.instagram.com/novahelmstudios/'] },
                { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: site.url, publisher: { '@id': `${site.url}/#organization` }, inLanguage: 'en' },
            ] }) }} />
            <section className="mx-auto flex min-h-0 max-w-7xl items-start py-6 sm:min-h-[calc(100vh-7rem)] sm:items-center sm:py-0">
                <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
                    <div>
                        <p className="mb-4 inline-flex max-w-full rounded-full border border-emerald-400/20 bg-black/20 px-4 py-2 text-xs font-medium leading-none text-emerald-100/90 backdrop-blur-sm sm:mb-5 sm:text-sm">
                            Indie games built with narrative, systems, and care
                        </p>
                        <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-100 to-orange-300 sm:text-5xl lg:text-7xl leading-tight mb-5 sm:mb-6">
                            Independent games. Unsettling stories.
                        </h1>
                        <p className="max-w-3xl text-base sm:text-lg lg:text-2xl text-emerald-50 font-normal leading-relaxed mb-8 sm:mb-10">
                            NovaHelm Studios is an independent game studio developing Stillness Below, an atmospheric psychological survival horror game.
                        </p>

                        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                            <Link
                                href="/projects"
                                className="group relative inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-8 py-4 text-base font-semibold text-slate-950 shadow-2xl shadow-emerald-950/20 transition-all duration-300 hover:from-emerald-400 hover:to-emerald-500 hover:-translate-y-0.5 sm:w-auto sm:text-lg"
                            >
                                <Gamepad2 className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
                                Explore Projects
                            </Link>
                            <Link
                                href="/contact"
                                className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-emerald-400/30 px-8 py-4 text-base font-medium text-emerald-100 transition-all duration-300 hover:border-orange-400/50 hover:bg-orange-400/10 hover:text-orange-100 sm:w-auto sm:text-lg"
                            >
                                <Mail className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
                                Contact Us
                            </Link>
                        </div>


                    </div>

                    <article className="rounded-3xl border border-white/10 bg-slate-950/85 p-6 sm:p-8">
                        <p className="text-sm font-semibold text-emerald-200">Featured game · In development</p>
                        <img src="/stillness-below-title-840.webp" alt="" width="840" height="294" className="my-8 h-auto w-full" />
                        <h2 className="text-3xl font-bold text-white">Stillness Below</h2>
                        <p className="mt-3 text-sm text-emerald-200">Psychological survival horror · Unreal Engine 5</p>
                        <p className="mt-5 leading-7 text-gray-200">Enter the abandoned St. Mercy Hospital, searching for your missing sister Sarah.</p>
                        <Link href="/projects/stillness-below/" className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-emerald-300 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-200">Explore Stillness Below →</Link>
                    </article>
                </div>
            </section>
        </div>
    );
}


export const metadata = pageMetadata("NovaHelm Studios — Independent Game Studio", "Discover NovaHelm Studios, developer of Stillness Below, an atmospheric psychological survival horror game in development with Unreal Engine 5.", "/");
