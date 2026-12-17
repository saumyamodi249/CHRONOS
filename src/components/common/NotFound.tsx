import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="px-5 pt-28 text-center">
      <p className="font-serif text-4xl font-medium md:text-6xl">Lost in time</p>
      <p className="mt-3 text-sm text-[var(--theme-muted)]">That page doesn't exist.</p>
      <Link to="/journey" className="mt-6 inline-block text-[var(--theme-gold-soft)] underline">
        Return to the beginning
      </Link>
    </div>
  );
}
