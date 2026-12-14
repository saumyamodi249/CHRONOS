export interface Topic { id: string; label: string; keywords: string }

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
