import { SectionHeading } from "@/components/ui";
import { site, pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Privacy",
  "How the NovaHelm Studios website handles browsing, external links, and email contact.",
  "/privacy/",
);
export default function Privacy() {
  return (
    <div className="page prose">
      <SectionHeading index="INFORMATION" title="Privacy, plainly stated" />
      <h2>This website</h2>
      <p>
        This is a static studio website hosted on GitHub Pages. We do not add
        advertising, analytics, tracking pixels, contact forms, or third-party
        media embeds. Fonts and website artwork are hosted with the site.
      </p>
      <h2>Hosting and external services</h2>
      <p>
        GitHub may process request information, such as IP addresses, to deliver
        and secure the site. See{" "}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
          GitHub’s privacy statement
        </a>
        . Links to itch.io, YouTube, and other websites open services with their
        own privacy practices.
      </p>
      <h2>Email</h2>
      <p>
        If you email us, we receive your address and the information you choose
        to send. We use that information to respond and handle your inquiry.
        Avoid including sensitive personal information that is not needed for
        your request.
      </p>
      <h2>Questions</h2>
      <p>
        Contact <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </div>
  );
}
