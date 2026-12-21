import { createContext, createElement, useContext, type ReactNode } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useWikiSummary, useWikiExtract, useMetSearch, useLocSearch, useItem } from "../services/queries";
import { wikiSummaryToItem } from "../services/adapters/articleAdapter";
import { cacheItems } from "../lib/itemCache";
import { paramToId } from "../utils/text";
import { formatArtifactMeta, parseArticleBody, resolveArticleTitle } from "../utils/records";
import Spinner from "../components/common/Spinner";
import ErrorState from "../components/common/ErrorState";
import type { ArticleContextValue, ArtifactContextValue } from "../types/records";

const ArticleContext = createContext<ArticleContextValue | null>(null);
const ArtifactContext = createContext<ArtifactContextValue | null>(null);

export function ArticleProvider({ children }: { children: ReactNode }) {
  const { title: rawTitle = "", slug } = useParams();
  const stateTitle = (useLocation().state as { wikiTitle?: string } | null)?.wikiTitle;
  const title = resolveArticleTitle(rawTitle, slug, stateTitle);

  const summary = useWikiSummary(title);
  const resolvedTitle = summary.data?.title ?? title;
  const extract = useWikiExtract(resolvedTitle);
  const met = useMetSearch({ q: resolvedTitle, perPage: 4 });
  const loc = useLocSearch({ q: resolvedTitle, perPage: 4 });

  if (summary.isLoading) {
    return createElement("div", { className: "flex min-h-[60vh] items-center justify-center" }, createElement(Spinner));
  }

  if (summary.error || !summary.data) {
    return createElement(
      "div",
      { className: "mx-auto max-w-2xl px-5 pt-20" },
      createElement(ErrorState, { title: "Article not found", error: summary.error, onRetry: () => summary.refetch() })
    );
  }

  const value: ArticleContextValue = {
    summary: summary.data,
    item: cacheItems([wikiSummaryToItem(summary.data)])[0],
    hero: summary.data.originalimage?.source ?? summary.data.thumbnail?.source,
    body: parseArticleBody(extract.data),
    isExtractLoading: extract.isLoading,
    related: [...(met.data?.items ?? []), ...(loc.data?.items ?? [])],
    isRelatedLoading: met.isLoading || loc.isLoading,
  };

  return createElement(ArticleContext.Provider, { value }, createElement("article", null, children));
}

export function useArticle() {
  const ctx = useContext(ArticleContext);
  if (!ctx) throw new Error("useArticle must be used inside ArticleProvider");
  return ctx;
}

export function ArtifactProvider({ children }: { children: ReactNode }) {
  const { id: param = "" } = useParams();
  const id = paramToId(param);
  const { data: item, isLoading, error, refetch } = useItem(id);

  if (isLoading) {
    return createElement("div", { className: "flex min-h-[60vh] items-center justify-center" }, createElement(Spinner));
  }

  if (error || !item) {
    return createElement(
      "div",
      { className: "mx-auto max-w-2xl px-5 pt-20" },
      createElement(ErrorState, {
        title: "This record could not be opened",
        error: error ?? new Error("It is not in the cache. Open it again from a search result, or visit the source site."),
        onRetry: () => refetch(),
      })
    );
  }

  const value: ArtifactContextValue = { item, ...formatArtifactMeta(item) };

  return createElement(
    ArtifactContext.Provider,
    { value },
    createElement("div", { className: "grid gap-6 pt-6 md:gap-8 md:pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-10 lg:pt-10" }, children)
  );
}

export function useArtifact() {
  const ctx = useContext(ArtifactContext);
  if (!ctx) throw new Error("useArtifact must be used inside ArtifactProvider");
  return ctx;
}
