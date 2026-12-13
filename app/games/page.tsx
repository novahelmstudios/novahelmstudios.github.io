import { SectionHeading, GameCard } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Our games",
  "Explore Stillness Below, the flagship psychological survival horror game from NovaHelm Studios.",
  "/games/",
);
export default function Games() {
  return (
    <div className="page">
      <SectionHeading index="02" title="Worlds in the making">
        Independent development. A singular focus on atmosphere, story, and the
        experience of being there.
      </SectionHeading>
      <GameCard />
      <p className="small-note">
        Our current flagship project. More from its development as it becomes
        ready to share.
      </p>
    </div>
  );
}
