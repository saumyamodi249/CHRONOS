import SafeImage from "../../../components/common/SafeImage";
import { useArtifact } from "../../../hooks/records";

export default function ArtifactMedia() {
  const { item } = useArtifact();

  return (
    <div className="mx-auto w-fit max-w-full overflow-hidden rounded-xl border border-[var(--theme-border-subtle)] bg-[var(--theme-card-bg)] lg:sticky lg:top-24 lg:self-start">
      <SafeImage
        src={item.fullImageUrl ?? item.imageUrl}
        alt={item.title}
        className="block max-h-[75vh] w-auto max-w-full object-contain"
      />
    </div>
  );
}
