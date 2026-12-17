import { SectionHeading } from "../../components/common/ui";
import WikiImageCard from "../../components/cards/WikiImageCard";
import { ERA_PERIODS } from "../../data/periods";
import { formatYear } from "../../utils/year";

const ERA_IMAGES: Record<string, string> = {
  ancient: "Great Pyramid of Giza", medieval: "Alhambra", renaissance: "Florence Cathedral", modern: "Eiffel Tower",
};
const ERA_BLURBS: Record<string, string> = {
  ancient: "The birth of cities, writing and empires.", medieval: "Kingdoms, trade routes and cathedrals.",
  renaissance: "A rebirth of art and learning.", modern: "A world remade by revolution and industry.",
};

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
