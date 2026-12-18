import SectionHeading from "../../components/common/SectionHeading";
import WikiImageCard from "../../components/cards/WikiImageCard";
import { ERA_PERIODS } from "../../data/discover";
import { ERA_BLURBS, ERA_IMAGES } from "../../data/journey";
import { formatYear } from "../../utils/year";

export default function ErasSection() {
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading eyebrow="Explore through time" title="Choose your era." description="Each era opens the timeline at that period." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {ERA_PERIODS.map((era) => (
          <WikiImageCard key={era.id} title={ERA_IMAGES[era.id]} label={era.label} blurb={`${ERA_BLURBS[era.id]} ${formatYear(era.from)} to ${era.to >= 2000 ? "present" : formatYear(era.to)}.`} to={`/timeline?from=${era.from}&to=${era.to}`} />
        ))}
      </div>
    </section>
  );
}
