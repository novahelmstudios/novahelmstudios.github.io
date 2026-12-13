import Link from "next/link";
import { SectionHeading } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Media",
  "Official NovaHelm Studios branding and Stillness Below title artwork. Find approved public assets and press information.",
  "/media/",
);
export default function Media() {
  return (
    <div className="page">
      <SectionHeading index="04" title="From the studio">
        Official public artwork and identity. A closer look at the worlds we’re
        building.
      </SectionHeading>
      <div className="media-grid">
        <figure>
          <a
            href="/logo.png"
            download="novahelm-studios-logo.png"
            className="media-preview studio-logo"
          >
            <img
              src="/logo.png"
              alt="NovaHelm Studios official logo"
              width="533"
              height="156"
            />
          </a>
          <figcaption>
            <div>
              <h2>NovaHelm Studios</h2>
              <span className="eyebrow">STUDIO LOGO / PNG</span>
            </div>
            <a
              className="text-link"
              href="/logo.png"
              download="novahelm-studios-logo.png"
              aria-label="Download NovaHelm Studios logo"
            >
              DOWNLOAD ↓
            </a>
          </figcaption>
        </figure>
        <figure>
          <a
            className="media-preview"
            href="/stillness-below-logo.png"
            download="stillness-below-title.png"
          >
            <img
              src="/stillness-below-title-480.webp"
              srcSet="/stillness-below-title-480.webp 480w, /stillness-below-title-840.webp 840w"
              sizes="(max-width: 760px) 85vw, 480px"
              alt="Stillness Below official title artwork"
              width="480"
              height="168"
              loading="lazy"
            />
          </a>
          <figcaption>
            <div>
              <h2>Stillness Below</h2>
              <span className="eyebrow">OFFICIAL TITLE ART / PNG</span>
            </div>
            <a
              className="text-link"
              href="/stillness-below-logo.png"
              download="stillness-below-title.png"
              aria-label="Download Stillness Below title artwork"
            >
              DOWNLOAD ↓
            </a>
          </figcaption>
        </figure>
      </div>
      <section className="editorial">
        <p className="eyebrow">MORE TO COME</p>
        <div>
          <h2>A first look, when it’s ready.</h2>
          <p>
            Approved gameplay screenshots and trailers will appear here as
            development progresses. For editorial requests, contact the studio.
          </p>
          <Link className="button" href="/press/">
            PRESS RESOURCES ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
