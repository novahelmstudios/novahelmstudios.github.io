import Link from "next/link";
import { SectionHeading } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Careers",
  "Current hiring information for NovaHelm Studios.",
  "/careers/",
);
export default function Careers() {
  return (
    <div className="page">
      <SectionHeading index="CAREERS" title="Keep in touch">
        We’re not actively hiring right now. Future opportunities will be shared
        here when they become available.
      </SectionHeading>
      <Link className="button" href="/contact/">
        CONTACT THE STUDIO ↗
      </Link>
    </div>
  );
}
