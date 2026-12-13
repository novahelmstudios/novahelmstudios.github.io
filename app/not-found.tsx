import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page error-page">
      <p className="eyebrow">404 / ROUTE NOT FOUND</p>
      <h1>
        Off the map<span className="accent">.</span>
      </h1>
      <p>
        This page may have moved or is no longer part of our public portfolio.
      </p>
      <div className="feature-actions">
        <Link className="button primary" href="/games/">
          EXPLORE OUR GAMES ↗
        </Link>
        <Link className="text-link" href="/">
          RETURN HOME ↗
        </Link>
      </div>
    </div>
  );
}
