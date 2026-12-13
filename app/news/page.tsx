import { SectionHeading } from "@/components/ui";
import { news, site, pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Development updates",
  "Follow public development updates from NovaHelm Studios and Stillness Below.",
  "/news/",
);
export default function News() {
  return (
    <div className="page">
      <SectionHeading index="UPDATES" title="Development updates">
        Follow Stillness Below as it takes shape.
      </SectionHeading>
      {news.length ? (
        news.map((n) => (
          <article className="news-entry" key={n.url}>
            <img src={n.image} alt="" loading="lazy" width="800" height="450" />
            <p className="eyebrow">
              <time dateTime={n.date}>{n.date}</time> / {n.category}
            </p>
            <h2>
              <a href={n.url}>{n.title} ↗</a>
            </h2>
            <p>{n.summary}</p>
          </article>
        ))
      ) : (
        <section className="editorial">
          <p className="eyebrow">DEVELOPMENT CHANNELS</p>
          <div>
            <h2>When there’s something to share.</h2>
            <p>
              There are no published studio articles here yet. Follow the
              official project page for public development updates.
            </p>
            <a className="button primary" href={site.game.store}>
              FOLLOW STILLNESS BELOW ↗
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
