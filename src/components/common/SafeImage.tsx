import { useState } from "react";
import { LuLandmark } from "react-icons/lu";
import type { SafeImageProps } from "../../types/common";

function upscaleWikiThumb(url?: string, width = 500): string | undefined {
  if (!url) return undefined;
  return url.includes("/thumb/") ? url.replace(/\/\d+px-/, `/${width}px-`) : url;
}

export default function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  eager = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const resolvedSrc = upscaleWikiThumb(src);
  const resolvedFallback = upscaleWikiThumb(fallbackSrc);
  const candidates = [resolvedSrc, src, resolvedFallback, fallbackSrc].filter(
    (u, i, arr): u is string => Boolean(u) && arr.indexOf(u) === i,
  );
  const activeSrc = candidates.find((u) => !failed[u]);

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
