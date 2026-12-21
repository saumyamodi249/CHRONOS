import type { PageHeaderProps } from "../../types/common";

export default function PageHeader({ eyebrow, title, description, children, noDivider }: PageHeaderProps) {
  return (
    <div className={noDivider ? undefined : "border-b border-[var(--theme-border-subtle)] pb-6 md:pb-8"}>
      <p className="label mb-2.5 text-[var(--theme-gold)] md:mb-3">{eyebrow}</p>
      <h1 className="font-serif text-3xl font-medium leading-[1.06] text-[var(--theme-ink)] md:text-5xl lg:text-7xl">{title}</h1>
      {description && <p className="mt-3 text-xs leading-6 text-[var(--theme-muted)] md:mt-4 md:text-sm lg:text-base lg:leading-7">{description}</p>}
      {children && <div className="mt-5 md:mt-6 lg:mt-7">{children}</div>}
    </div>
  );
}
