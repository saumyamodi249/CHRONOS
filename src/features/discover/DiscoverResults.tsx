import { LuInfo } from "react-icons/lu";
import EmptyState from "../../components/common/EmptyState";
import { useDiscoverResults } from "../../hooks/discover";
import { formatYear } from "../../utils/year";
import DiscoverButton from "./DiscoverButton";
import DiscoverySection from "./DiscoverySection";

export default function DiscoverResults() {
  const { period, base, hasQuery, tab, setTab, show, wiki, loc, met, eu } = useDiscoverResults();

  if (!hasQuery) {
    return (
      <div className="mt-8 pb-10 md:mt-10 lg:mt-12">
        <EmptyState title="Pick a place to begin" hint="Try “Ahmedabad” with the 15th century and Architecture, or “Egypt” in the Ancient World." />
      </div>
    );
  }

  return (
    <div className="pb-10">
      <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[var(--theme-gold)]/20 bg-[var(--theme-gold)]/[0.04] p-3 text-xs leading-5 text-[var(--theme-muted)] md:mt-8 md:gap-3 md:p-4">
        <LuInfo size={16} className="mt-0.5 shrink-0 text-[var(--theme-gold)]" />
        <p>
          Showing results for <div className="inline text-[var(--theme-ink)]">“{base}”</div> · {period ? `${period.label} (${formatYear(period.from)} to ${formatYear(period.to)})` : "All Time"}.
          {" "}Explore historical records, museum collections, and related articles. Period filters apply to dated museum and archive objects, while articles are matched by topic relevance.
        </p>
      </div>

      <DiscoverButton tab={tab} onSelect={setTab} />

      {show("articles") && <DiscoverySection title="Articles" subtitle="Wikipedia" q={wiki} />}
      {show("photos") && <DiscoverySection title="Photographs" subtitle="Library of Congress" q={loc} />}
      {show("art") && <DiscoverySection title="Art and artifacts" subtitle="The Met" q={met} />}
      {show("europe") && <DiscoverySection title="European collections" subtitle="Europeana" q={eu} />}
    </div>
  );
}
