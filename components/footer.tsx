import Link from "next/link";
import { site } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} NOVAHELM STUDIOS</span>
      <div>
        {site.socials.map((s) => (
          <a href={s.url} key={s.label}>
            {s.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
        <Link href="/news/">Updates</Link>
        <Link href="/privacy/">Privacy</Link>
      </div>
      <span className="footer-location">PAKISTAN / INDEPENDENT</span>
    </footer>
  );
}
