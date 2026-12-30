import { lazy, Suspense } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import NotFound from "../components/common/NotFound";
import JourneyPage from "../features/journey/JourneyPage";

const DiscoverPage = lazy(() => import("../features/discover/DiscoverPage"));
const TimelinePage = lazy(() => import("../features/timeline/TimelinePage"));
const WorldPage = lazy(() => import("../features/worldThroughTime/WorldPage"));
const ArchivePage = lazy(() => import("../features/archive/ArchivePage"));
const EmpiresPage = lazy(() => import("../features/empires&kingdoms/EmpiresPage"));
const StoriesPage = lazy(() => import("../features/stories/StoriesPage"));
const StoryPage = lazy(() => import("../features/stories/StoryPage"));
const CollectionsPage = lazy(() => import("../features/collections/CollectionsPage"));
const CardDetailsPage = lazy(
  () => import("../features/collections/saveditems/cardsdetails/CardDetailsPage"),
);
const TodayPage = lazy(() => import("../features/today/TodayPage"));
const Records = lazy(() => import("../features/records/Records"));

const RECORD_PREFIXES = [
  "",
  "discover/",
  "timeline/",
  "world-through-time/",
  "archive/",
  "empires-and-kingdoms/",
  "collections/",
  "collections/:folder/",
];

export default function Router() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/journey" replace />} />
          <Route path="journey" element={<JourneyPage />} />
          <Route path="journey/today/:title" element={<Records type="article" />} />
          <Route path="journey/empires-and-kingdoms/:title" element={<Records type="article" />} />
          <Route path="journey/stories/:slug" element={<StoryPage />} />
          <Route path="journey/stories/:slug/:title" element={<Records type="article" />} />
          <Route path="discover/:tab?" element={<DiscoverPage />} />
          <Route path="timeline/:era?" element={<TimelinePage />} />
          <Route path="world-through-time" element={<WorldPage />} />
          <Route path="archive/:source?" element={<ArchivePage />} />
          <Route path="empires-and-kingdoms/:era?" element={<EmpiresPage />} />
          <Route path="stories" element={<StoriesPage />} />
          <Route path="stories/:slug" element={<StoryPage />} />
          <Route path="stories/:slug/:title" element={<Records type="article" />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="collections/personal-timeline" element={<CollectionsPage />} />
          <Route path="collections/:folder" element={<CardDetailsPage />} />
          <Route path="today" element={<TodayPage />} />
          {RECORD_PREFIXES.flatMap((prefix) => [
            <Route key={`${prefix}article`} path={`${prefix}article/:title`} element={<Records type="article" />} />,
            <Route key={`${prefix}artifact`} path={`${prefix}artifact/:id`} element={<Records type="artifact" />} />,
          ])}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
