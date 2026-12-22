import type { Period } from "../types";
import type { DiscoverTab } from "../types/discover";
import { ordinal } from "../utils/year";

const centuries: Period[] = Array.from({ length: 11 }, (_, i) => {
  const n = i + 10; // 10th .. 20th century
  return { id: `c${n}`, label: `${ordinal(n)} century`, from: (n - 1) * 100 + 1, to: n * 100 };
});

export const ERA_PERIODS: Period[] = [
  { id: "ancient", label: "Ancient World", from: -3000, to: 500 },
  { id: "medieval", label: "Medieval Era", from: 500, to: 1500 },
  { id: "renaissance", label: "Renaissance", from: 1300, to: 1600 },
  { id: "modern", label: "Modern Age", from: 1500, to: 2026 },
];

export const PERIODS: Period[] = [...ERA_PERIODS, ...centuries];
export const getPeriod = (id?: string | null) => PERIODS.find((p) => p.id === id);

export interface Topic {
  id: string;
  label: string;
  keywords: string;
}

export const TOPICS: Topic[] = [
  { id: "architecture", label: "Architecture", keywords: "architecture" },
  { id: "art", label: "Art and culture", keywords: "art" },
  { id: "war", label: "War and conflict", keywords: "battle war" },
  { id: "religion", label: "Religion", keywords: "religion temple" },
  { id: "science", label: "Science and invention", keywords: "science invention" },
  { id: "trade", label: "Trade and economy", keywords: "trade" },
  { id: "rulers", label: "Rulers and politics", keywords: "ruler empire" },
  { id: "daily", label: "Everyday life", keywords: "daily life" },
];

export const getTopic = (id?: string | null) => TOPICS.find((t) => t.id === id);

export const DISCOVER_TABS: [DiscoverTab, string][] = [
  ["all", "All sources"],
  ["articles", "Articles"],
  ["photos", "Photographs"],
  ["art", "Art and artifacts"],
  ["europe", "European collections"],
];
