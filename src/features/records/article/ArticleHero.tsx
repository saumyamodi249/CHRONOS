import SafeImage from "../../../components/common/SafeImage";
import { useArticle } from "../../../hooks/records";

export default function ArticleHero() {
  const { summary, hero } = useArticle();

  return (
    <div className="relative h-[320px] overflow-hidden border-b border-[var(--theme-border-subtle)] md:h-[480px] lg:h-[580px]">
      <SafeImage src={hero} alt={summary.title} className="absolute inset-0 h-full w-full object-cover object-[center_20%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/55 to-bg/10" />
      <div className="absolute inset-x-0 bottom-0 flex max-w-[1100px] flex-col justify-end px-4 pb-6 md:px-10 md:pb-10">
        <p className="label mb-2 text-gold md:mb-3">Article Â· Wikipedia</p>
        <h1 className="font-serif text-4xl font-medium leading-[1.02] text-ink md:text-6xl lg:text-7xl">{summary.title}</h1>
        {summary.description && <p className="mt-2 text-sm text-[var(--theme-ink-soft)] md:mt-3 md:text-base">{summary.description}</p>}
      </div>
    </div>
  );
}
