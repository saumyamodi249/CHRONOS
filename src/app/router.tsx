import { lazy, Suspense } from "react";
import { Route, Routes, Link } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import { Spinner } from "../components/common/ui";

const HomePage = lazy(() => import("../features/home/HomePage"));
const DiscoverPage = lazy(() => import("../features/discover/DiscoverPage"));
const TimelinePage = lazy(() => import("../features/timeline/TimelinePage"));
const WorldPage = lazy(() => import("../features/world/WorldPage"));
const ArchivePage = lazy(() => import("../features/archive/ArchivePage"));
const StoriesPage = lazy(() => import("../features/stories/StoriesPage"));
const StoryPage = lazy(() => import("../features/stories/StoryPage"));
const ThenNowPage = lazy(() => import("../features/thenNow/ThenNowPage"));
const CollectionsPage = lazy(() => import("../features/collections/CollectionsPage"));
const ArticlePage = lazy(() => import("../features/article/ArticlePage"));
const ArtifactPage = lazy(() => import("../features/article/ArtifactPage"));

function NotFound() {
  return (
    <div className="px-5 pt-28 text-center">
      <p className="font-serif text-6xl">Lost in time</p>
      <p className="mt-3 text-sm text-muted">That page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block text-gold-soft underline">Return to the beginning</Link>
    </div>
  );
}

export default function Router() {
  return (
    <Suspense fallback={<div className="px-9 pt-16"><Spinner /></div>}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="discover" element={<DiscoverPage />} />
          <Route path="timeline" element={<TimelinePage />} />
          <Route path="world" element={<WorldPage />} />
          <Route path="archive" element={<ArchivePage />} />
          <Route path="stories" element={<StoriesPage />} />
          <Route path="stories/:slug" element={<StoryPage />} />
          <Route path="then-and-now" element={<ThenNowPage />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="article/:title" element={<ArticlePage />} />
          <Route path="artifact/:id" element={<ArtifactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
