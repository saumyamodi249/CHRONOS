import { getStory, STORIES } from "../data/stories";
import { CIVILIZATIONS } from "../data/journey";
import { EMPIRES } from "../data/empires";
import { EVENTS } from "../data/timeline";
import { titleToSlug } from "./text";
import type { HistoricalItem } from "../types";
import type { ArtifactRowProps } from "../types/records";

const KNOWN_TITLES = [
  ...CIVILIZATIONS,
  ...EMPIRES.map((e) => e.title),
  ...EVENTS.map((e) => e.wiki),
  ...STORIES.flatMap((s) => s.chapters.map((c) => c.wiki)),
];

export function resolveArticleTitle(rawTitle: string, slug?: string, stateTitle?: string): string {
  if (stateTitle) return stateTitle;
  const normalizedSlug = encodeURIComponent(rawTitle.toLowerCase());
  const storyMatch = slug
    ? getStory(slug)?.chapters.find((c) => titleToSlug(c.wiki) === normalizedSlug || c.wiki.replace(/ /g, "-") === rawTitle)?.wiki
    : undefined;
  const knownMatch = KNOWN_TITLES.find((t) => titleToSlug(t) === normalizedSlug);
  return storyMatch ?? knownMatch ?? rawTitle.replace(/-/g, " ");
}

export function parseArticleBody(extract?: string): string[] {
  return (extract ?? "").split("\n").filter((p) => p.trim()).slice(0, 14);
}

export function isSectionHeading(paragraph: string): boolean {
  return /^[A-Z][^.!?]{0,60}$/.test(paragraph);
}

export function formatArtifactMeta(item: HistoricalItem): { typeLabel: string; rows: ArtifactRowProps[] } {
  const typeLabel = {
    photograph: "Photograph or document",
    artifact: "Artwork or artifact",
    article: "Article",
  }[item.type];

  const dateLabel = item.dateKind === "created" ? "Date made" : item.dateKind === "event" ? "Event date" : "Date";

  const rows: ArtifactRowProps[] = [
    { keys: dateLabel, values: item.date },
    { keys: "Creator", values: item.creator },
    { keys: "Place", values: item.location },
    { keys: "Source", values: item.source },
    { keys: "Credit", values: item.credit },
    { keys: "Licence", values: item.license },
  ];

  return { typeLabel, rows };
}
