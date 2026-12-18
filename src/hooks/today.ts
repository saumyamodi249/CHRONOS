import { useOnThisDay } from "../services/queries";

const TODAY_LABEL = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long" });

/** Provides today's formatted date label and Wikipedia "On this day" events. */
export function useToday() {
  const { data, isLoading, error, refetch } = useOnThisDay();
  return { today: TODAY_LABEL, data, isLoading, error, refetch };
}
