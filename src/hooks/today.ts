import { useOnThisDay } from "../services/queries";

/** Provides today's formatted date label and Wikipedia "On this day" events. */
export function useToday() {
  const { data, isLoading, error, refetch } = useOnThisDay();
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  return { today, data, isLoading, error, refetch };
}
