import Link from "next/link";
import { site } from "@/lib/site";
export function SectionHeading({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{index} / NOVAHELM STUDIOS</p>
      <h1>
        {title}
        <span className="accent">.</span>
      </h1>
      {children && <p className="lead">{children}</p>}
    </header>
  );
}
export function StoreLink() {
  return (
    <a href={site.game.store} className="button primary">
      FOLLOW THE GAME <span aria-hidden="true">↗</span>
    </a>
  );
}
export function GameCard() {
  return (
    <Link href={site.game.url} className="game-card">
      <div className="game-card-art">
        <img
          src="/stillness-below-title-480.webp"
          srcSet="/stillness-below-title-480.webp 480w, /stillness-below-title-840.webp 840w"
          sizes="(max-width: 760px) 85vw, 480px"
          alt="Stillness Below"
          width="480"
          height="168"
        />
        <span className="eyebrow">01 / FLAGSHIP PROJECT</span>
      </div>
      <div className="game-card-info">
        <div>
          <span className="status">
            <i /> IN DEVELOPMENT
          </span>
          <h2>Stillness Below</h2>
          <p>First-person psychological survival horror</p>
        </div>
        <span className="round-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </Link>
  );
}
export function FactSheet() {
  return (
    <dl className="facts">
      {[
        ["DEVELOPER / PUBLISHER", site.name],
        ["GENRE", "Psychological survival horror"],
        ["EXPERIENCE", "Single-player · First-person"],
        ["ENGINE", "Unreal Engine 5"],
        ["STATUS", site.game.status],
        ["RELEASE", site.game.release],
        ["PLATFORMS", "To be announced"],
      ].map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
