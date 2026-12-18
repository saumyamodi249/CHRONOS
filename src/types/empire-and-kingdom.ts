export type EmpireEra = "all" | "Ancient" | "Medieval" | "Early Modern";

export interface Empire {
  title: string;
  era: Exclude<EmpireEra, "all">;
  region: string;
  span: string;
}
