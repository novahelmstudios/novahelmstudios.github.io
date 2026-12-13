import Link from "next/link";
import { site, pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "NovaHelm Studios",
  "Independent game development. Explore Stillness Below, a first-person psychological survival horror game in development.",
  "/",
);
export default function Home() {
  return (
    <section className="home-hero">
      <h1 className="sr-only">NovaHelm Studios</h1>
      <div className="hero-topline">
        <span className="eyebrow">HOME / NOVAHELM STUDIOS</span>
        <span className="status">
          <i /> STILLNESS BELOW — IN DEVELOPMENT
        </span>
      </div>
      <div className="project-panel">
        <div className="panel-heading">
          <span>CURRENT PROJECT</span>
          <span>01</span>
        </div>
        <div className="project-content">
          <p className="eyebrow">
            FIRST-PERSON / PSYCHOLOGICAL SURVIVAL HORROR
          </p>
          <Link href={site.game.url} className="project-logo-link">
            <img
              src="/stillness-below-title-480.webp"
              srcSet="/stillness-below-title-480.webp 480w, /stillness-below-title-840.webp 840w"
              sizes="(max-width:760px) 80vw, 480px"
              width="480"
              height="168"
              fetchPriority="high"
              alt="Stillness Below"
            />
          </Link>
          <p className="project-description">
            Enter the abandoned St. Mercy Hospital. Find out what happened to
            Sarah.
          </p>
          <dl className="project-facts">
            <div>
              <dt>DEVELOPER</dt>
              <dd>NOVAHELM STUDIOS</dd>
            </div>
            <div>
              <dt>STATUS</dt>
              <dd>IN DEVELOPMENT</dd>
            </div>
            <div>
              <dt>RELEASE</dt>
              <dd>TO BE ANNOUNCED</dd>
            </div>
          </dl>
          <div className="feature-actions">
            <Link href={site.game.url} className="button primary">
              EXPLORE GAME <span aria-hidden="true">›</span>
            </Link>
            <a href={site.game.store} className="button">
              FOLLOW DEVELOPMENT <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="panel-bottom">
          <span>NOVAHELM STUDIOS</span>
          <Link href="/press/">PRESS RESOURCES ↗</Link>
        </div>
      </div>
      <div className="home-introduction">
        <span className="eyebrow">THE STUDIO</span>
        <p>
          We make atmospheric, narrative-driven games. Our current project is
          Stillness Below.
        </p>
        <Link className="text-link" href="/studio/">
          STUDIO INFORMATION <span aria-hidden="true">›</span>
        </Link>
      </div>
      <div className="hero-bottom">
        <span>STILLNESS BELOW / UNREAL ENGINE 5</span>
        <Link href="/contact/">CONTACT THE STUDIO ↗</Link>
      </div>
    </section>
  );
}
