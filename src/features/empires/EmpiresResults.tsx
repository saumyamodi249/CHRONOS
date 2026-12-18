import WikiImageCard from "../../components/cards/WikiImageCard";
import { useEmpiresContext } from "../../hooks/empires";

export default function EmpiresResults() {
  const { shown } = useEmpiresContext();

  return (
    <div className="grid grid-cols-1 gap-5 pt-8 md:grid-cols-2 md:pt-10 lg:grid-cols-3">
      {shown.map((e) => (
        <div key={e.title}>
          <WikiImageCard
            title={e.title}
            to={`/empires-and-kingdoms/article/${encodeURIComponent(e.title)}`}
            height="h-[320px]"
          />
          <p className="label mt-3 text-[var(--theme-gold)]">
            {e.region} · {e.span}
          </p>
        </div>
      ))}
    </div>
  );
}
