import { useEffect, useState, type ReactNode } from "react";
import { LuTriangleAlert, LuLandmark, LuLoader, LuSearchX, LuChevronLeft, LuChevronRight } from "react-icons/lu";

export function SafeImage({ src, fallbackSrc, alt, className = "" }: { src?: string; fallbackSrc?: string; alt: string; className?: string }) {
  const [stage, setStage] = useState<"primary" | "fallback" | "failed">("primary");

  useEffect(() => {
    setStage("primary");
  }, [src, fallbackSrc]);

  const activeSrc = stage === "primary" ? src : stage === "fallback" ? fallbackSrc : undefined;

  if (!activeSrc) {
    return (
      <div className={`flex items-center justify-center border border-[var(--theme-border-subtle)] bg-[var(--theme-surface-bg)] text-[var(--theme-gold)]/35 ${className}`} role="img" aria-label={alt}>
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
      onError={() => setStage((s) => (s === "primary" && fallbackSrc && fallbackSrc !== src ? "fallback" : "failed"))}
      className={className}
    />
  );
}

export function SectionHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="label mb-2 text-[var(--theme-gold)]">{eyebrow}</p>}
        <h2 className="font-serif text-3xl font-medium leading-tight text-[var(--theme-ink)] md:text-4xl lg:text-5xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--theme-muted)]">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="border-b border-[var(--theme-border-subtle)] pb-6 md:pb-8">
      <p className="label mb-2.5 text-[var(--theme-gold)] md:mb-3">{eyebrow}</p>
      <h1 className="font-serif text-3xl font-medium leading-[1.06] text-[var(--theme-ink)] md:text-5xl lg:text-7xl">{title}</h1>
      {description && <p className="mt-3 text-xs leading-6 text-[var(--theme-muted)] md:mt-4 md:text-sm lg:text-base lg:leading-7">{description}</p>}
      {children && <div className="mt-5 md:mt-6 lg:mt-7">{children}</div>}
    </div>
  );
}

export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-10 text-sm text-[var(--theme-muted)]" role="status">
      <LuLoader size={18} className="animate-spin text-[var(--theme-gold)]" /> {label}…
    </div>
  );
}

export function CardSkeletons({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4 md:gap-5 lg:grid-cols-4" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-lg border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)]">
          <div className="h-44 bg-[var(--theme-hover-fill)]" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-1/3 rounded bg-[var(--theme-hover-fill)]" />
            <div className="h-5 w-4/5 rounded bg-[var(--theme-hover-fill)]" />
            <div className="h-3 w-full rounded bg-[var(--theme-hover-fill)]" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-[var(--theme-border)] px-6 py-14 text-center">
      <LuSearchX size={26} className="mb-4 text-[var(--theme-gold)]" strokeWidth={1.4} />
      <p className="font-serif text-2xl font-medium text-[var(--theme-ink)]">{title}</p>
      {hint && <p className="mt-2 max-w-md text-sm text-[var(--theme-muted)]">{hint}</p>}
    </div>
  );
}

export function ErrorState({ title = "This source could not be reached", error, onRetry }: { title?: string; error?: unknown; onRetry?: () => void }) {
  const msg = error instanceof Error ? error.message : undefined;
  return (
    <div className="flex flex-col items-center rounded-lg border border-[var(--theme-danger-border)] bg-[var(--theme-danger-bg)] px-6 py-12 text-center" role="alert">
      <LuTriangleAlert size={24} className="mb-3 text-[var(--theme-danger-text)]" strokeWidth={1.5} />
      <p className="font-serif text-2xl font-medium text-[var(--theme-ink)]">{title}</p>
      {msg && <p className="mt-2 max-w-md text-xs text-[var(--theme-muted)]">{msg}</p>}
      {onRetry && (
        <button onClick={onRetry} className="mt-5 rounded-[10px] border border-[var(--theme-gold)]/50 px-5 py-2.5 text-xs font-medium text-[var(--theme-gold)] transition hover:bg-[var(--theme-gold)] hover:text-[var(--theme-bg)]">
          Try again
        </button>
      )}
    </div>
  );
}

export function Pager({ page, onPage, hasMore, total }: { page: number; onPage: (p: number) => void; hasMore?: boolean; total?: number }) {
  return (
    <div className="mt-10 flex items-center justify-center gap-5 text-sm text-[var(--theme-muted)]">
      <button aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} className="rounded-[10px] p-2 transition enabled:hover:text-[var(--theme-gold)] disabled:opacity-30">
        <LuChevronLeft size={18} />
      </button>
      <div>Page {page}{total ? ` · ${total.toLocaleString()} results` : ""}</div>
      <button aria-label="Next page" disabled={!hasMore} onClick={() => onPage(page + 1)} className="rounded-[10px] p-2 transition enabled:hover:text-[var(--theme-gold)] disabled:opacity-30">
        <LuChevronRight size={18} />
      </button>
    </div>
  );
}

export function Chip({ active, onClick, children }: { active?: boolean; onClick?: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 whitespace-nowrap rounded-[10px] border px-3.5 py-1.5 text-xs font-medium transition md:px-4 md:py-2 ${active ? "border-[var(--theme-gold)] bg-[var(--theme-gold)]/15 text-[var(--theme-gold-soft)]" : "border-[var(--theme-border)] text-[var(--theme-muted)] hover:border-[var(--theme-gold)]/50 hover:text-[var(--theme-ink)]"
        }`}
    >
      {children}
    </button>
  );
}
