import { PageHeader } from "../../components/common/ui";
import WikiImageCard from "../../components/cards/WikiImageCard";
import { STORIES } from "../../data/stories";

export default function StoriesPage() {
  return (
    <>
      <PageHeader eyebrow="Stories" title="History, retold." description="Curated journeys through civilizations, people, inventions and ideas. Every chapter is drawn live from Wikipedia, with a link to the full article." />
      <div className="grid grid-cols-1 gap-5 pt-8 md:grid-cols-2 md:pt-10 lg:grid-cols-3">
        {STORIES.map((s) => (
          <div key={s.slug}>
            <WikiImageCard title={s.cover} label={s.title} blurb={s.deck} to={`/stories/${s.slug}`} height="h-[400px]" />
            <p className="label mt-3 text-[var(--theme-gold)]">{s.category} · {s.chapters.length} chapters</p>
          </div>
        ))}
      </div>
    </>
  );
}
