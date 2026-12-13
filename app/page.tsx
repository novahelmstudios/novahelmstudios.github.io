import Link from "next/link";
import { StoreLink } from "@/components/ui";
import { site, pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Independent worlds. Unforgettable experiences.",
  "NovaHelm Studios is an independent game studio in Pakistan. Discover Stillness Below, our psychological survival horror game in development.",
  "/",
);
export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/interface-art.svg"
        fetchPriority="high"
      />
      <section className="home-hero">
        <div className="hero-art" aria-hidden="true" />
        <div className="hero-topline">
          <span className="eyebrow">01 / WELCOME TO NOVAHELM</span>
          <span className="status">
            <i /> CREATING INDEPENDENTLY
          </span>
        </div>
        <div className="hero-intro">
          <p className="eyebrow">SMALL STUDIO. DEEPER WORLDS.</p>
          <h1>
            Independent
            <br />
            worlds.
            <br />
            <em>Unforgettable</em>
            <br />
            experiences<span className="accent">.</span>
          </h1>
          <p className="hero-description">
            We’re NovaHelm Studios. An independent team in Pakistan crafting
            atmospheric, narrative-driven games.
          </p>
          <Link href="/studio/" className="text-link">
            MEET THE STUDIO <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="featured-game">
          <div className="feature-rule">
            <span className="eyebrow">CURRENTLY IN DEVELOPMENT</span>
            <span aria-hidden="true">01 — 01</span>
          </div>
          <Link href={site.game.url} className="featured-title">
            STILLNESS
            <br />
            <span>BELOW</span>
            <span className="feature-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <p>Some places should stay forgotten.</p>
          <div className="feature-actions">
            <Link href={site.game.url} className="button primary">
              EXPLORE THE GAME <span aria-hidden="true">↗</span>
            </Link>
            <a href={site.game.store} className="text-link">
              FOLLOW ON ITCH.IO ↗
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>ATMOSPHERE / NARRATIVE / EXPLORATION</span>
          <span>ABSTRACT INTERFACE ART · NOT GAMEPLAY</span>
        </div>
      </section>
      <section className="home-about">
        <p className="eyebrow">THE WORLDS WE MAKE</p>
        <div>
          <h2>
            Stories you step into.
            <br />
            Places that stay with you.
          </h2>
          <p>
            We build around a feeling, a place, a question worth following. Our
            first flagship project, Stillness Below, takes that approach into
            the silence of an abandoned hospital.
          </p>
          <StoreLink />
        </div>
      </section>
    </>
  );
}
