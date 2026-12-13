import Link from "next/link";
import { SectionHeading } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "The studio",
  "Meet NovaHelm Studios, an independent game development studio based in Pakistan, creating atmospheric, narrative-driven experiences.",
  "/studio/",
);
export default function Studio() {
  return (
    <div className="page">
      <SectionHeading index="03" title="A small studio. A world of intent.">
        NovaHelm Studios is an independent game development studio based in
        Pakistan. We make immersive, atmospheric games built around stories
        worth exploring.
      </SectionHeading>
      <div className="studio-banner">
        <span className="eyebrow">PAKISTAN / INDEPENDENT DEVELOPMENT</span>
        <span className="studio-wordmark">
          NOVA
          <br />
          <span>HELM</span>
          <span className="accent">_</span>
        </span>
        <span className="eyebrow">IDEAS BECOME PLACES.</span>
      </div>
      <section className="editorial">
        <p className="eyebrow">OUR APPROACH</p>
        <div>
          <h2>Make every detail matter.</h2>
          <p>
            A room can tell a story before a character speaks. A sound can
            change how a space feels. We care about those details, and about the
            systems that make them work together.
          </p>
          <p>
            Our development brings gameplay, environment design, and
            storytelling into the same conversation. We build in Unreal Engine
            5, with an emphasis on iteration, technical clarity, and
            performance.
          </p>
          <Link className="text-link" href="/games/stillness-below/">
            DISCOVER STILLNESS BELOW ↗
          </Link>
        </div>
      </section>
      <section className="contact-strip">
        <h2>Let’s make a connection.</h2>
        <Link href="/contact/" className="button">
          CONTACT THE STUDIO ↗
        </Link>
      </section>
    </div>
  );
}
