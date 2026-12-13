import Link from "next/link";
import { StoreLink, FactSheet } from "@/components/ui";
import { site, pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Stillness Below",
  "Enter St. Mercy Hospital in Stillness Below, a first-person psychological survival horror game by NovaHelm Studios. In development; release date to be announced.",
  "/games/stillness-below/",
);
export default function Game() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/interface-art.svg"
        fetchPriority="high"
      />
      <section className="game-hero">
        <div className="hero-art" aria-hidden="true" />
        <Link className="eyebrow back-link" href="/games/">
          ← ALL GAMES
        </Link>
        <div className="game-hero-content">
          <span className="status">
            <i /> IN DEVELOPMENT
          </span>
          <h1 className="sr-only">Stillness Below</h1>
          <img
            className="official-title"
            fetchPriority="high"
            src="/stillness-below-title-480.webp"
            srcSet="/stillness-below-title-480.webp 480w, /stillness-below-title-840.webp 840w"
            sizes="(max-width: 760px) 85vw, 480px"
            alt="Stillness Below official title artwork"
            width="480"
            height="168"
          />
          <p className="eyebrow">FIRST-PERSON PSYCHOLOGICAL SURVIVAL HORROR</p>
          <p className="game-tagline">
            Some places should
            <br />
            stay forgotten.
          </p>
          <StoreLink />
        </div>
        <span className="art-caption">
          ABSTRACT INTERFACE ART · NOT GAMEPLAY
        </span>
      </section>
      <div className="page game-body">
        <section className="editorial">
          <p className="eyebrow">01 / THE STORY</p>
          <div>
            <h2>
              She went inside.
              <br />
              You followed.
            </h2>
            <p>
              Sarah disappeared after entering the abandoned St. Mercy Hospital.
              As her brother Adam, you enter its empty halls looking for
              answers.
            </p>
            <p>
              What remains of the hospital carries traces of disturbing
              experiments. In a place shaped by isolation and uncertainty, even
              your own perception may be difficult to trust.
            </p>
          </div>
        </section>
        <section className="editorial">
          <p className="eyebrow">02 / DEVELOPMENT DIRECTION</p>
          <div>
            <h2>Fear in the details.</h2>
            <p>
              Stillness Below is in active development. These are the
              experiences we’re working toward; features may change before
              release.
            </p>
            <div className="feature-list">
              {[
                [
                  "01",
                  "Explore the silence",
                  "Uncover a story through the spaces and traces left behind.",
                ],
                [
                  "02",
                  "Question what you see",
                  "Psychological horror shaped by uncertainty and hallucinations.",
                ],
                [
                  "03",
                  "Survive the encounter",
                  "Planned stealth and threatening encounters where caution matters.",
                ],
              ].map(([n, t, d]) => (
                <article key={n}>
                  <span className="eyebrow">{n} / PLANNED</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="editorial">
          <p className="eyebrow">03 / GAME INFORMATION</p>
          <div>
            <h2>Still taking shape.</h2>
            <FactSheet />
            <p className="small-note">
              Official screenshots and video will be added when approved for
              release. Follow the game’s public page for updates.
            </p>
            <StoreLink />
          </div>
        </section>
        <section className="contact-strip">
          <h2>Writing about the game?</h2>
          <Link className="button" href="/press/">
            PRESS RESOURCES ↗
          </Link>
        </section>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoGame",
            name: site.game.title,
            url: site.url + site.game.url,
            genre: "Psychological survival horror",
            gameplayMode: "SinglePlayer",
            author: { "@type": "Organization", name: site.name },
            publisher: { "@type": "Organization", name: site.name },
            description:
              "A first-person psychological survival horror game set in the abandoned St. Mercy Hospital. In development.",
          }),
        }}
      />
    </>
  );
}
