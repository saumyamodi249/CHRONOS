<div align="center">

# ⏳ CHRONOS

### **Travel beyond the present.**

*An interactive timeline and world exploration app built with D3.js, MapLibre GL, Dexie, and React 19.*

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/D3.js-F9A03C?style=for-the-badge&logo=d3dotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/MapLibre_GL-396CB2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
</p>

</div>

---

## ✨ Features

### Data Visualization & Maps
- **Interactive timelines** — dynamic **D3.js** visualizations for exploring historical context
- **Vector world maps** — smooth geographic exploration powered by **MapLibre GL**

### Offline Storage & Data Sync
- **Local persistence** — client-side **IndexedDB** storage powered by **Dexie**
- **Smart caching** — server-state management via **TanStack React Query** and **Axios**
- **Normalized adapters** — clean API/query/adapter pipeline inside `src/services/`

### Architecture & UI
- **Zustand stores** — dedicated `useExplorerStore` and `useUIStore` for predictable state updates
- **Feature modules** — scalable organization across `app`, `features`, `components`, `hooks`, `lib`, `store`, and `types`
---

## 🗂️ Project Structure

```text
└── src/
    ├── index.css                                     # Tailwind CSS theme tokens & global styles
    ├── main.tsx                                      # React entry point
    ├── app/
    │   ├── App.tsx                                   # Root app component & routing
    │   ├── providers.tsx                             # App context & query providers
    │   └── router.tsx                                # Client-side route definitions
    ├── components/
    │   ├── cards/
    │   │   ├── ItemCard.tsx                          # Item Card component
    │   │   └── WikiImageCard.tsx                     # Wiki Image Card component
    │   ├── common/
    │   │   ├── CardSkeletons.tsx                     # Card Skeletons component
    │   │   ├── EmptyState.tsx                        # Empty State component
    │   │   ├── ErrorState.tsx                        # Error State component
    │   │   ├── NotFound.tsx                          # Not Found component
    │   │   ├── PageHeader.tsx                        # Page Header component
    │   │   ├── SafeImage.tsx                         # Safe Image component
    │   │   ├── SaveButton.tsx                        # Save Button component
    │   │   ├── SectionHeading.tsx                    # Section Heading component
    │   │   ├── SelectMenu.tsx                        # Select Menu component
    │   │   ├── Spinner.tsx                           # Spinner component
    │   │   └── Tabs.tsx                              # Tabs component
    │   └── layout/
    │       ├── Bottom.tsx                            # Bottom component
    │       ├── Header.tsx                            # Header component
    │       ├── Layout.tsx                            # Root layout, fonts & metadata
    │       └── Sidebar.tsx                           # Sidebar component
    ├── data/
    │   ├── archive.ts                                # Static data (archive)
    │   ├── discover.ts                               # Static data (discover)
    │   ├── empires.ts                                # Static data (empires)
    │   ├── journey.ts                                # Static data (journey)
    │   ├── stories.ts                                # Static data (stories)
    │   └── timeline.ts                               # Static data (timeline)
    ├── features/
    │   ├── archive/
    │   │   ├── ArchiveFilter.tsx                     # Archive Filter component
    │   │   ├── ArchiveHeader.tsx                     # Archive Header component
    │   │   ├── ArchivePage.tsx                       # Archive Page component
    │   │   ├── ArchivePagination.tsx                 # Archive Pagination component
    │   │   └── ArchiveResults.tsx                    # Archive Results component
    │   ├── collections/
    │   │   ├── CollectionsHeader.tsx                 # Collections Header component
    │   │   ├── CollectionsPage.tsx                   # Collections Page component
    │   │   ├── CollectionsResults.tsx                # Collections Results component
    │   │   ├── CollectionTab.tsx                     # Collection Tab component
    │   │   ├── saveditems/
    │   │   │   ├── CardGrid2X2.tsx                   # Card Grid2 X2 component
    │   │   │   ├── CollectionsAll3.tsx               # Collections All3 component
    │   │   │   ├── CollectionSearch.tsx              # Collection Search component
    │   │   │   ├── ManageCollection.tsx              # Manage Collection component
    │   │   │   ├── NewCollection.tsx                 # New Collection component
    │   │   │   ├── SavedItemsPage.tsx                # Saved Items Page component
    │   │   │   ├── SortCollection.tsx                # Sort Collection component
    │   │   │   └── cardsdetails/
    │   │   │       ├── AddSavedItemsModal.tsx        # Add Saved Items Modal component
    │   │   │       ├── CardDetail.tsx                # Card Detail component
    │   │   │       ├── CardDetailHeader.tsx          # Card Detail Header component
    │   │   │       ├── CardDetailList.tsx            # Card Detail List component
    │   │   │       ├── CardDetailsPage.tsx           # Card Details Page component
    │   │   │       ├── ClearAll.tsx                  # Clear All component
    │   │   │       ├── PlusCollection.tsx            # Plus Collection component
    │   │   │       └── SelectAll.tsx                 # Select All component
    │   │   └── timeline/
    │   │       ├── TimelineEmpty.tsx                 # Timeline Empty component
    │   │       ├── TimeLinePage.tsx                  # Time Line Page component
    │   │       ├── TimelineToolbar.tsx               # Timeline Toolbar component
    │   │       ├── CenturyView/
    │   │       │   ├── Card.tsx                      # Card component
    │   │       │   ├── CenturyViewList.tsx           # Century View List component
    │   │       │   ├── CenturyViewListPerCard.tsx    # Century View List Per Card component
    │   │       │   ├── CenturyViewPage.tsx           # Century View Page component
    │   │       │   └── Columns.tsx                   # Columns component
    │   │       ├── EventCards/
    │   │       │   ├── Card.tsx                      # Card component
    │   │       │   ├── CardDetail.tsx                # Card Detail component
    │   │       │   ├── EventCardsPage.tsx            # Event Cards Page component
    │   │       │   └── PrevNext.tsx                  # Prev Next component
    │   │       └── TimelineView/
    │   │           ├── Card.tsx                      # Card component
    │   │           ├── Chronometer.tsx               # Chronometer component
    │   │           ├── TimelineCard.tsx              # Timeline Card component
    │   │           ├── TimelineCardDetail.tsx        # Timeline Card Detail component
    │   │           └── TimelineViewPage.tsx          # Timeline View Page component
    │   ├── discover/
    │   │   ├── DiscoverButton.tsx                    # Discover Button component
    │   │   ├── DiscoverFilter.tsx                    # Discover Filter component
    │   │   ├── DiscoverHeader.tsx                    # Discover Header component
    │   │   ├── DiscoverPage.tsx                      # Discover Page component
    │   │   ├── DiscoverResults.tsx                   # Discover Results component
    │   │   └── DiscoverySection.tsx                  # Discovery Section component
    │   ├── empires&kingdoms/
    │   │   ├── EmpiresFilter.tsx                     # Empires Filter component
    │   │   ├── EmpiresHeader.tsx                     # Empires Header component
    │   │   ├── EmpiresPage.tsx                       # Empires Page component
    │   │   └── EmpiresResults.tsx                    # Empires Results component
    │   ├── journey/
    │   │   ├── CivilizationsSection.tsx              # Civilizations Section component
    │   │   ├── DiscoverBar.tsx                       # Discover Bar component
    │   │   ├── ErasSection.tsx                       # Eras Section component
    │   │   ├── Homepage.tsx                          # Homepage component
    │   │   ├── JourneyBottom.tsx                     # Journey Bottom component
    │   │   ├── JourneyPage.tsx                       # Journey Page component
    │   │   ├── StoriesSection.tsx                    # Stories Section component
    │   │   └── TodaySection.tsx                      # Today Section component
    │   ├── records/
    │   │   ├── Records.tsx                           # Records component
    │   │   ├── article/
    │   │   │   ├── ArticleBody.tsx                   # Article Body component
    │   │   │   ├── ArticleHero.tsx                   # Article Hero component
    │   │   │   ├── ArticlePage.tsx                   # Article Page component
    │   │   │   └── ArticleRelated.tsx                # Article Related component
    │   │   └── artifact/
    │   │       ├── ArtifactDetails.tsx               # Artifact Details component
    │   │       ├── ArtifactMedia.tsx                 # Artifact Media component
    │   │       └── ArtifactPage.tsx                  # Artifact Page component
    │   ├── stories/
    │   │   ├── StoriesHeader.tsx                     # Stories Header component
    │   │   ├── StoriesList.tsx                       # Stories List component
    │   │   ├── StoriesPage.tsx                       # Stories Page component
    │   │   ├── StoryChapter.tsx                      # Story Chapter component
    │   │   └── StoryPage.tsx                         # Story Page component
    │   ├── timeline/
    │   │   ├── TimelineChart.tsx                     # Timeline Chart component
    │   │   ├── TimelineDetail.tsx                    # Timeline Detail component
    │   │   ├── TimelineEraTabs.tsx                   # Timeline Era Tabs component
    │   │   ├── TimelineFilters.tsx                   # Timeline Filters component
    │   │   ├── TimelineHeader.tsx                    # Timeline Header component
    │   │   └── TimelinePage.tsx                      # Timeline Page component
    │   ├── today/
    │   │   ├── TodayHeader.tsx                       # Today Header component
    │   │   ├── TodayPage.tsx                         # Today Page component
    │   │   └── TodayResults.tsx                      # Today Results component
    │   └── worldThroughTime/
    │       ├── WorldFilter.tsx                       # World Filter component
    │       ├── WorldHeader.tsx                       # World Header component
    │       ├── WorldMap.tsx                          # World Map component
    │       ├── WorldPage.tsx                         # World Page component
    │       ├── WorldPlacesList.tsx                   # World Places List component
    │       └── WorldResults.tsx                      # World Results component
    ├── hooks/
    │   ├── archive.ts                                # Custom hook (archive)
    │   ├── collections.ts                            # Custom hook (collections)
    │   ├── collectionsSaved.ts                       # Custom hook (collections Saved)
    │   ├── collectionTimeline.ts                     # Custom hook (collection Timeline)
    │   ├── discover.ts                               # Custom hook (discover)
    │   ├── empires.ts                                # Custom hook (empires)
    │   ├── journey.ts                                # Custom hook (journey)
    │   ├── records.ts                                # Custom hook (records)
    │   ├── stories.ts                                # Custom hook (stories)
    │   ├── stuck.ts                                  # Custom hook (stuck)
    │   ├── timeline.ts                               # Custom hook (timeline)
    │   ├── timelinechart.ts                          # Custom hook (timelinechart)
    │   ├── today.ts                                  # Custom hook (today)
    │   └── worldThroughTime.ts                       # Custom hook (world Through Time)
    ├── lib/
    │   ├── db.ts                                     # Helper utilities (db)
    │   └── itemCache.ts                              # Helper utilities (item Cache)
    ├── services/
    │   ├── lookup.ts                                 # Lookup helpers & resolution
    │   ├── sources.ts                                # Data source registry
    │   ├── adapters/
    │   │   ├── archiveAdapter.ts                     # archive Adapter module
    │   │   ├── articleAdapter.ts                     # article Adapter module
    │   │   └── artworkAdapter.ts                     # artwork Adapter module
    │   ├── api/
    │   │   ├── europeana.ts                          # API / service module (europeana)
    │   │   ├── http.ts                               # API / service module (http)
    │   │   ├── loc.ts                                # API / service module (loc)
    │   │   ├── met.ts                                # API / service module (met)
    │   │   ├── nominatim.ts                          # API / service module (nominatim)
    │   │   └── wikipedia.ts                          # API / service module (wikipedia)
    │   └── queries/
    │       └── index.ts                              # index module
    ├── store/
    │   ├── useExplorerStore.ts                       # State store (use Explorer Store)
    │   └── useUIStore.ts                             # State store (use UIStore)
    ├── types/
    │   ├── archive.ts                                # TypeScript types (archive)
    │   ├── collections.ts                            # TypeScript types (collections)
    │   ├── collectionsSaved.ts                       # TypeScript types (collections Saved)
    │   ├── collectionsTimeline.ts                    # TypeScript types (collections Timeline)
    │   ├── common.ts                                 # TypeScript types (common)
    │   ├── discover.ts                               # TypeScript types (discover)
    │   ├── empire-and-kingdom.ts                     # TypeScript types (empire and kingdom)
    │   ├── index.ts                                  # TypeScript types (index)
    │   ├── records.ts                                # TypeScript types (records)
    │   ├── stories.ts                                # TypeScript types (stories)
    │   ├── timeline.ts                               # TypeScript types (timeline)
    │   └── world-through-time.ts                     # TypeScript types (world through time)
    └── utils/
        ├── collectionsSaved.ts                       # Helper utilities (collections Saved)
        ├── collectionsTimeline.ts                    # Helper utilities (collections Timeline)
        ├── records.ts                                # Helper utilities (records)
        ├── text.ts                                   # Helper utilities (text)
        ├── timeline.ts                               # Helper utilities (timeline)
        ├── worldThroughTime.ts                       # Helper utilities (world Through Time)
        └── year.ts                                   # Helper utilities (year)

public/                             # Static images, icons & media assets
```

---

## 🔧 Installation & Setup

### 1️⃣ Clone Repository

``bash
git clone https://github.com/saumyamodi249/CHRONOS.git
cd CHRONOS
``

### 2️⃣ Install Dependencies

``bash
npm install
``

### 3️⃣ Setup Environment Variables

Copy `.env.example` to `.env` and fill in your values:

``bash
cp .env.example .env
``

### 4️⃣ Run the Project

``bash
npm run dev
``
---

## 🔄 How the App Flows (Startup, Data & Sync)

```mermaid
flowchart TD
    A["App Startup (main.tsx → App.tsx)"] --> B["Providers (React Query Client)"]
    B --> C["Router (router.tsx)"]
    C --> D["Zustand Stores (useExplorerStore / useUIStore)"]
    D --> E["Data Layer (services/queries + api + adapters)"]
    E --> F["Lookup & Sources (lookup.ts / sources.ts)"]
    F --> G["IndexedDB Cache (Dexie)"]
    G --> H["Interactive UI (D3.js Timeline & MapLibre GL Map)"]
    E <--> I["External APIs (Axios)"]
```

- **Startup:** Mounts React Query provider and client router before initializing explorer and UI stores.
- **Data Flow:** UI triggers queries through `services/queries` and normalized `adapters` for consistent rendering.
- **Offline Sync:** Saved records and lookups persist locally in **Dexie (IndexedDB)** for fast reloads.


---

## License

CHRONOS is **licensed** under the [MIT License](LICENSE).
---

<div align="center">

Built by **Saumya Modi** · [@saumyamodi249](https://github.com/saumyamodi249)

</div>