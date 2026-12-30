import { useState } from "react";
import { LuLandmark } from "react-icons/lu";
import type { SafeImageProps } from "../../types/common";

export default function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  eager = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  let activeSrc: string | undefined;
  if (src && !failed[src]) {
    activeSrc = src;
  } else if (fallbackSrc && !failed[fallbackSrc]) {
    activeSrc = fallbackSrc;
  }

  if (!activeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center border border-[var(--theme-border-subtle)] bg-surface text-gold/35 ${className}`}
      >
        <LuLandmark size={20} strokeWidth={1.4} />
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      referrerPolicy="no-referrer"
      onError={() => setFailed((prev) => ({ ...prev, [activeSrc]: true }))}
      className={className}
    />
  );
}
