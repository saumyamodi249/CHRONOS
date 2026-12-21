import type { ReactNode } from "react";
import type { HistoricalItem } from "./index";

export interface CardSkeletonsProps {
  count?: number;
}

export interface EmptyStateProps {
  title: string;
  hint?: string;
}

export interface ErrorStateProps {
  title?: string;
  error?: unknown;
  onRetry?: () => void;
}

export interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  noDivider?: boolean;
}

export interface SafeImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export interface SaveButtonProps {
  item: HistoricalItem;
  variant?: "icon" | "full";
}

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectMenuProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  ariaLabel: string;
  className?: string;
  direction?: "up" | "down";
  icon?: ReactNode;
}

export interface SpinnerProps {
  label?: string;
}

export interface TabsProps {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}
