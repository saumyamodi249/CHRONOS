import { useEffect, useState, type ReactNode } from "react";
import { LuTriangleAlert, LuLandmark, LuLoader, LuSearchX, LuChevronLeft, LuChevronRight } from "react-icons/lu";

const fallbackCache = new Map<string, string | null>();

async function findCommonsThumb(query: string): Promise<string | null> {
  const key = query.trim().toLowerCase();
  if (!key || key === "historic site") return null;
  if (fallbackCache.has(key)) return fallbackCache.get(key) ?? null;
  try {
    const params = new URLSearchParams({
      action: "query", format: "json", origin: "*",
      generator: "search", gsrsearch: query, gsrnamespace: "6", gsrlimit: "3",
      prop: "imageinfo", iiprop: "url|mime", iiurlwidth: "500",
    });
    const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`);
    if (!res.ok) return null;
    const data = await res.json();
    const pages = data?.query?.pages ? (Object.values(data.query.pages) as Array<{ imageinfo?: Array<{ thumburl?: string; url?: string; mime?: string }> }>) : [];
    const hit = pages.find((p) => {
      const m = p.imageinfo?.[0]?.mime ?? "";
      return m === "image/jpeg" || m === "image/png";
    });
    const url = hit?.imageinfo?.[0]?.thumburl ?? hit?.imageinfo?.[0]?.url ?? null;
    fallbackCache.set(key, url);
    return url;
  } catch {
    return null;
  }
}

export function SafeImage({ src, alt, className = "" }: { src?: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const [fallback, setFallback] = useState<string | null>(null);

  useEffect(() => {
    setFailed(false);
    setFallback(null);
  }, [src, alt]);

  useEffect(() => {
    if ((src && !failed) || !alt) return;
    let cancelled = false;
    void findCommonsThumb(alt).then((url) => {
      if (!cancelled && url) setFallback(url);
    });
    return () => { cancelled = true; };
  }, [src, failed, alt]);

  const activeSrc = !src || failed ? fallback : src;
  if (!activeSrc) {
    return (
      <div className={`flex items-center justify-center border border-white/[0.06] bg-[#14151a] text-gold/35 ${className}`} role="img" aria-label={alt}>
        <LuLandmark size={20} strokeWidth={1.4} />
      </div>
    );
  }
  return (
    <img
      src={activeSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (activeSrc === fallback) setFallback(null);
        else setFailed(true);
      }}
      className={className}
    />
  );
}

export function SectionHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="label mb-2 text-gold">{eyebrow}</p>}
        <h2 className="font-serif text-4xl font-medium leading-tight text-ink md:text-5xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="border-b border-white/[0.07] px-5 pb-8 pt-10 md:px-9 md:pt-14">
      <div className="mx-auto max-w-[1400px]">
        <p className="label mb-3 text-gold">{eyebrow}</p>
        <h1 className="font-serif text-5xl font-medium leading-[1.02] text-ink md:text-7xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">{description}</p>}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </div>
  );
}

export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-10 text-sm text-muted" role="status">
      <LuLoader size={18} className="animate-spin text-gold" /> {label}…
    </div>
  );
}

export function CardSkeletons({ count = 8 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-lg border border-white/[0.06] bg-card">
          <div className="h-44 bg-white/[0.04]" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-1/3 rounded bg-white/[0.06]" />
            <div className="h-5 w-4/5 rounded bg-white/[0.06]" />
            <div className="h-3 w-full rounded bg-white/[0.04]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-white/10 px-6 py-14 text-center">
      <LuSearchX size={26} className="mb-4 text-gold" strokeWidth={1.4} />
      <p className="font-serif text-2xl text-ink">{title}</p>
      {hint && <p className="mt-2 max-w-md text-sm text-muted">{hint}</p>}
    </div>
  );
}

export function ErrorState({ title = "This source could not be reached", error, onRetry }: { title?: string; error?: unknown; onRetry?: () => void }) {
  const msg = error instanceof Error ? error.message : undefined;
  return (
    <div className="flex flex-col items-center rounded-lg border border-red-400/20 bg-red-400/[0.04] px-6 py-12 text-center" role="alert">
      <LuTriangleAlert size={24} className="mb-3 text-red-300/80" strokeWidth={1.5} />
      <p className="font-serif text-2xl text-ink">{title}</p>
      {msg && <p className="mt-2 max-w-md text-xs text-muted">{msg}</p>}
      {onRetry && (
        <button onClick={onRetry} className="mt-5 border border-gold/50 px-5 py-2.5 text-xs text-gold transition hover:bg-gold hover:text-bg">
          Try again
        </button>
      )}
    </div>
  );
}

export function Pager({ page, onPage, hasMore, total }: { page: number; onPage: (p: number) => void; hasMore?: boolean; total?: number }) {
  return (
    <div className="mt-10 flex items-center justify-center gap-5 text-sm text-muted">
      <button disabled={page <= 1} onClick={() => onPage(page - 1)} className="flex items-center gap-1 border border-white/10 px-4 py-2 transition enabled:hover:border-gold enabled:hover:text-gold disabled:opacity-30">
        <LuChevronLeft size={15} /> Previous
      </button>
      <span>Page {page}{total ? ` · ${total.toLocaleString()} results` : ""}</span>
      <button disabled={!hasMore} onClick={() => onPage(page + 1)} className="flex items-center gap-1 border border-white/10 px-4 py-2 transition enabled:hover:border-gold enabled:hover:text-gold disabled:opacity-30">
        Next <LuChevronRight size={15} />
      </button>
    </div>
  );
}

export function Chip({ active, onClick, children }: { active?: boolean; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-xs transition ${
        active ? "border-gold bg-gold/15 text-gold-soft" : "border-white/10 text-muted hover:border-gold/50 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
