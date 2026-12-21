import { useParams } from "react-router-dom";
import { getStory } from "../data/stories";
import { wikiSummaryToItem } from "../services/adapters/articleAdapter";
import { useWikiSummary } from "../services/queries";
import type { StoryChapter } from "../types/stories";
import { titleToSlug } from "../utils/text";

/** Loads the active story metadata and cover image from the route slug. */
export function useStoryDetail() {
  const { slug } = useParams();
  const story = getStory(slug);
  const cover = useWikiSummary(story?.cover);
  const coverImage = cover.data?.thumbnail?.source ?? cover.data?.originalimage?.source;

  return { story, coverImage };
}

/** Loads Wikipedia summary data and derived links for a single story chapter. */
export function useStoryChapter(ch: StoryChapter) {
  const { data, isLoading, error } = useWikiSummary(ch.wiki);
  const imageUrl = data?.thumbnail?.source ?? data?.originalimage?.source;
  const articlePath = titleToSlug(ch.wiki);
  const item = data ? wikiSummaryToItem(data) : undefined;

  return { data, isLoading, error, imageUrl, articlePath, item };
}
