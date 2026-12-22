import { Route, Routes, Navigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import NotFound from "../components/common/NotFound";
import JourneyPage from "../features/journey/JourneyPage";
import DiscoverPage from "../features/discover/DiscoverPage";
import TimelinePage from "../features/timeline/TimelinePage";
import WorldPage from "../features/worldThroughTime/WorldPage";
import ArchivePage from "../features/archive/ArchivePage";
import EmpiresPage from "../features/empires&kingdoms/EmpiresPage";
import StoriesPage from "../features/stories/StoriesPage";
import StoryPage from "../features/stories/StoryPage";
import CollectionsPage from "../features/collections/CollectionsPage";
import CardDetailsPage from "../features/collections/saveditems/cardsdetails/CardDetailsPage";
import TodayPage from "../features/today/TodayPage";
import Records from "../features/records/Records";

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
  );
}
