import { Link } from "react-router-dom";
import { LuChevronRight } from "react-icons/lu";
import SectionHeading from "../../components/common/SectionHeading";
import WikiImageCard from "../../components/cards/WikiImageCard";
import { STORIES } from "../../data/stories";

export default function StoriesSection() {
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading eyebrow="Stories" title="History, retold." action={<Link to="/stories" className="flex items-center gap-1 text-sm font-medium text-[var(--theme-gold-soft)] hover:underline">All stories <LuChevronRight size={15} /></Link>} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {STORIES.slice(0, 3).map((s) => (
          <WikiImageCard key={s.slug} title={s.cover} label={s.title} blurb={s.deck} to={`/journey/stories/${s.slug}`} height="h-[360px]" />
        ))}
      </div>
    </section>
  );
}
