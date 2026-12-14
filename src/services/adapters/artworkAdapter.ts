import type { HistoricalItem } from "../../types";
import type { MetObject } from "../api/met";

export function metToItem(o: MetObject): HistoricalItem {
  const location = [o.city, o.state, o.county, o.country, o.region].filter(Boolean).join(", ");
  return {
    id: `met:${o.objectID}`,
    title: o.title || o.objectName || "Untitled",
    description: [o.objectName, o.medium, o.culture, o.period].filter(Boolean).join(" · ") || undefined,
    type: "artifact",
    imageUrl: o.primaryImageSmall || o.primaryImage || undefined,
    fullImageUrl: o.primaryImage || o.primaryImageSmall || undefined,
    source: "The Metropolitan Museum of Art",
    sourceId: "met",
    sourceUrl: o.objectURL || `https://www.metmuseum.org/art/collection/search/${o.objectID}`,
    date: o.objectDate || undefined,
    year: Number.isFinite(o.objectBeginDate) && (o.objectBeginDate !== 0 || o.objectEndDate !== 0) ? o.objectBeginDate : undefined,
    dateKind: "created",
    location: location || undefined,
    creator: o.artistDisplayName || undefined,
    credit: o.creditLine || undefined,
    license: o.isPublicDomain
      ? "CC0 / Public domain (The Met Open Access)"
      : "Not marked public domain. See The Met's terms before reuse.",
  };
}
