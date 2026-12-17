import { Logo } from "./Sidebar";

export default function Bottom() {
  return (
    <footer className="mt-16 shrink-0 border-t border-[var(--theme-border-subtle)] px-4 py-6 md:mt-24 md:px-10 md:py-8 lg:px-14">
      <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-start md:justify-between md:gap-8 md:text-left">
        <div className="shrink-0">
          <Logo size="text-2xl" />
        </div>
        <p className="max-w-md text-xs leading-5 text-[var(--theme-faint)] lg:max-w-xl">
          CHRONOS combines Wikipedia and Wikimedia Commons, the Library of Congress, The Metropolitan Museum of Art and Europeana. Every item shows its source and
          licence. Dates are the dates each source gives: an object's creation date is not the date of a historical event, and
          search results are not guaranteed to belong to the place or century you chose.
        </p>
      </div>
    </footer>
  );
}
