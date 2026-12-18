export type Region = "Africa" | "Asia" | "Europe" | "Americas" | "Middle East" | "Global";
export type Subject = "Politics" | "War" | "Religion" | "Science" | "Architecture" | "Culture" | "Exploration" | "Society";

export interface TimelineEvent {
  id: string;
  year: number;
  approx?: boolean;
  title: string;
  region: Region;
  subject: Subject;
  wiki: string;
}

export interface PlacedEvent {
  ev: TimelineEvent;
  x: number;
  lane: number | null;
}
