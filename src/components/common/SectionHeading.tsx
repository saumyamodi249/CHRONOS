import type { SectionHeadingProps } from "../../types/common";

export default function SectionHeading({ eyebrow, title, description, action }: SectionHeadingProps) {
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
