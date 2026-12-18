import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { HERO_SITES } from "../data/journey";
import { useWikiSummary } from "../services/queries";
import { useExplorerStore } from "../store/useExplorerStore";

/** Manages the rotating hero landmark state and active Wikipedia summary. */
export function useHeroSlider() {
  const [i, setI] = useState(0);
  const site = HERO_SITES[i];
  const { data } = useWikiSummary(site);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % HERO_SITES.length), 4500);
    return () => clearInterval(t);
  }, []);

  const img = data?.originalimage?.source ?? data?.thumbnail?.source;
  return { i, setI, site, data, img };
}

/** Manages the Journey discover bar inputs and navigation to /discover. */
export function useDiscoverBar() {
  const navigate = useNavigate();
  const { place, periodId, topicId, set } = useExplorerStore();
  const [local, setLocal] = useState(place);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = local.trim();
    set({ place: trimmed });
    const p = new URLSearchParams();
    if (trimmed) p.set("place", trimmed);
    if (periodId) p.set("period", periodId);
    if (topicId) p.set("topic", topicId);
    navigate(`/discover?${p.toString()}`);
  };

  return { local, setLocal, periodId, topicId, set, submit };
}
