import { Link } from "react-router-dom";
import { LiaLongArrowAltRightSolid } from "react-icons/lia";

export default function JourneyBottomCta() {
  return (
    <section className="pt-10 md:pt-14 lg:pt-16">
      <div className="gold-line mb-12 lg:mb-14" />
      <div className="flex flex-col items-center text-center">
        <h2 className="font-serif text-4xl font-medium text-[var(--theme-ink)] md:text-6xl lg:text-7xl">The past is always present.</h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-[var(--theme-muted)]">Start with a place you know and see how far back it goes.</p>
        <Link to="/discover" className="mt-8 flex items-center gap-3 rounded-[10px] border border-[var(--theme-gold)]/50 px-7 py-4 text-xs font-medium text-[var(--theme-gold-soft)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]">
          Open Discover <LiaLongArrowAltRightSolid size={18} />
        </Link>
      </div>
    </section>
  );
}
