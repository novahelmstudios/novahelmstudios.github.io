import Link from "next/link";
import { SectionHeading, FactSheet } from "@/components/ui";
import { site, pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Press resources",
  "Verified studio and game facts, approved logos, and press contact for NovaHelm Studios and Stillness Below.",
  "/press/",
);
export default function Press() {
  return (
    <div className="page">
      <SectionHeading index="PRESS" title="The facts. The essentials.">
        Public information for journalists, creators, and prospective
        collaborators.
      </SectionHeading>
      <section className="editorial">
        <p className="eyebrow">STUDIO OVERVIEW</p>
        <div>
          <h2>NovaHelm Studios</h2>
          <p>
            An independent game development studio based in Pakistan, focused on
            immersive, atmospheric, narrative-driven experiences. Its current
            flagship project is Stillness Below.
          </p>
          <a className="text-link" href={`mailto:${site.email}`}>
            {site.email} ↗
          </a>
        </div>
      </section>
      <section className="editorial">
        <p className="eyebrow">GAME FACT SHEET</p>
        <div>
          <h2>Stillness Below</h2>
          <p>
            Adam enters the abandoned St. Mercy Hospital to investigate the
            disappearance of his sister Sarah. A first-person psychological
            survival horror game, currently in development.
          </p>
          <FactSheet />
          <Link className="button" href="/media/">
            VIEW PUBLIC ASSETS ↗
          </Link>
          <p className="small-note">
            A downloadable press archive, approved gameplay screenshots, and a
            trailer are not yet available. Contact us for specific editorial
            needs.
          </p>
        </div>
      </section>
    </div>
  );
}
