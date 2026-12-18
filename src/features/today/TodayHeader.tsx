import PageHeader from "../../components/common/PageHeader";
import { useToday } from "../../hooks/today";

export default function TodayHeader() {
  const { today } = useToday();

  return (
    <PageHeader
      eyebrow={`Today in history · ${today}`}
      title="What happened on this day"
      description="Dated events from Wikipedia's “On this day” feed."
    />
  );
}
