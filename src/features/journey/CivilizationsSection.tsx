import { Link } from "react-router-dom";
import { LuChevronRight } from "react-icons/lu";
import SectionHeading from "../../components/common/SectionHeading";
import WikiImageCard from "../../components/cards/WikiImageCard";
import { CIVILIZATIONS } from "../../data/journey";
import { titleToSlug } from "../../utils/text";

export default function CivilizationsSection() {
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <SectionHeading
        eyebrow="Featured civilizations"
        title="Worlds worth knowing"
        action={
          <Link to="/empires-and-kingdoms" className="flex items-center gap-1 text-sm font-medium text-[var(--theme-gold-soft)] underline underline-offset-4 hover:text-[var(--theme-gold)]">
            View all <LuChevronRight size={15} />
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CIVILIZATIONS.map((c) => (
          <WikiImageCard key={c} title={c} to={`/journey/empires-and-kingdoms/${titleToSlug(c)}`} height="h-[280px]" />
        ))}
      </div>
    </section>
  );
}
