import { lazy, Suspense } from "react";
import { Route, Routes, Link, Navigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";

const HomeSection = lazy(() => import("../features/journey/HomeSection"));
const DiscoverPage = lazy(() => import("../features/discover/DiscoverPage"));
const TimelinePage = lazy(() => import("../features/timeline/TimelinePage"));
const WorldPage = lazy(() => import("../features/world/WorldPage"));
const ArchivePage = lazy(() => import("../features/archive/ArchivePage"));
const EmpiresPage = lazy(() => import("../features/empires/EmpiresPage"));
const StoriesPage = lazy(() => import("../features/stories/StoriesPage"));
const StoryPage = lazy(() => import("../features/stories/StoryPage"));
const CollectionsPage = lazy(() => import("../features/collections/CollectionsPage"));
const ArticlePage = lazy(() => import("../features/article/ArticlePage"));
const ArtifactPage = lazy(() => import("../features/article/ArtifactPage"));

function NotFound() {
  return (
    <div className="px-5 pt-28 text-center">
      <p className="font-serif text-4xl font-medium md:text-6xl">Lost in time</p>
      <p className="mt-3 text-sm text-[var(--theme-muted)]">That page doesn't exist.</p>
      <Link to="/journey" className="mt-6 inline-block text-[var(--theme-gold-soft)] underline">Return to the beginning</Link>
    </div>
  );
}

export default function Router() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/journey" replace />} />
          <Route path="journey" element={<HomeSection />} />
          <Route path="discover" element={<DiscoverPage />} />
          <Route path="timeline" element={<TimelinePage />} />
          <Route path="world-through-time" element={<WorldPage />} />
          <Route path="archive" element={<ArchivePage />} />
          <Route path="empires-and-kingdoms" element={<EmpiresPage />} />
          <Route path="stories" element={<StoriesPage />} />
          <Route path="stories/:slug" element={<StoryPage />} />
          <Route path="stories/:slug/:title" element={<ArticlePage />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="article/:title" element={<ArticlePage />} />
          <Route path="artifact/:id" element={<ArtifactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}