import { PageHeader } from "../../components/common/ui";
import WikiImageCard from "../../components/cards/WikiImageCard";
import { STORIES } from "../../data/stories";

export default function StoriesPage() {
  return (
    <>
      <PageHeader eyebrow="Stories" title="History, retold." description="Curated journeys through civilizations, people, inventions and ideas. Every chapter is drawn live from Wikipedia, with a link to the full article." />
      <div className="mx-auto grid max-w-[1400px] gap-5 px-5 pt-10 md:grid-cols-2 md:px-9 xl:grid-cols-3">
        {STORIES.map((s) => (
          <div key={s.slug}>
            <WikiImageCard title={s.cover} label={s.title} blurb={s.deck} to={`/stories/${s.slug}`} height="h-[400px]" />
            <p className="label mt-3 text-gold">{s.category} · {s.chapters.length} chapters</p>
          </div>
        ))}
      </div>
    </>
  );
}
