import { SectionHeading } from "@/components/ui";
import { site, pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Contact",
  "Contact NovaHelm Studios for business, press, collaborations, or questions about Stillness Below.",
  "/contact/",
);
export default function Contact() {
  return (
    <div className="page">
      <SectionHeading index="05" title="Start a conversation">
        Business inquiries, press, collaboration, or a question about our games.
        We’d like to hear from you.
      </SectionHeading>
      <section className="contact-panel">
        <span className="eyebrow">DIRECT LINE / STUDIO CONTACT</span>
        <a className="email-link" href={`mailto:${site.email}`}>
          contact<span>@novahelmstudios.com</span>
          <span aria-hidden="true">↗</span>
        </a>
        <p>
          Your email goes directly to the studio. If you’re contacting us about
          Stillness Below, include the game title in your subject line.
        </p>
      </section>
      <section className="editorial">
        <p className="eyebrow">ELSEWHERE</p>
        <div>
          <h2>Follow the process.</h2>
          <div className="social-list">
            {site.socials.map((s) => (
              <a key={s.label} href={s.url}>
                {s.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <p className="small-note">
            NovaHelm Studios. Independent game development.
          </p>
        </div>
      </section>
    </div>
  );
}
