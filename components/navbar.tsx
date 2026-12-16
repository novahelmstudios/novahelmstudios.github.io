'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
const links = [['/about/', 'About'], ['/projects/', 'Projects'], ['/studio/', 'Studio'], ['/careers/', 'Careers'], ['/contact/', 'Contact']];
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return <nav aria-label="Primary" className="sticky top-0 z-50 px-3 pt-3 sm:px-6" onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); } }}>
    <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-slate-950/95 px-4 py-3 shadow-lg lg:flex lg:items-center lg:justify-between lg:px-6">
      <div className="flex items-center justify-between gap-4"><Link href="/" aria-label="NovaHelm Studios home" onClick={() => setOpen(false)}><img src="/logo.png" alt="NovaHelm Studios" width="200" height="50" className="h-8 w-auto max-w-44" /></Link>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="primary-links" onClick={() => setOpen(!open)} className="min-h-11 rounded-xl border border-emerald-400/30 px-4 text-emerald-100 lg:hidden">{open ? 'Close' : 'Menu'}</button></div>
      <div id="primary-links" className={`${open ? 'flex' : 'hidden'} mt-3 flex-col gap-1 lg:mt-0 lg:flex lg:flex-row lg:gap-4`}>{links.map(([href, label]) => {
        const active = pathname === href.slice(0, -1) || pathname.startsWith(href);
        return <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined} className={`flex min-h-11 items-center rounded-xl px-4 font-semibold hover:bg-white/10 ${active ? 'bg-emerald-400/10 text-emerald-200 underline underline-offset-4' : 'text-gray-200'}`}>{label}</Link>;
      })}</div>
    </div>
  </nav>;
}
