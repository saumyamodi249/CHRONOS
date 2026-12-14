# CHRONOS: Travel beyond the present

Choose a place. Choose a time. Discover its past.

React + TypeScript + Vite + Tailwind CSS v4. No backend, no database.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

Node 20.19+ or 22.12+ is required.

## Optional: Europeana

Europeana needs an API key. Copy `.env.example` to `.env` (already done) and replace the key:

```
VITE_EUROPEANA_KEY=your_key_here
```

Get a free key at https://pro.europeana.eu/pages/get-api. `api2demo` works for light testing.
Anything prefixed `VITE_` is visible in the browser, so use a public, rate-limited key only.

## Sources

| Source | Used for |
| --- | --- |
| Wikipedia REST + Action API | Articles, summaries, "On this day", nearby places |
| Wikimedia Commons | Photographs with date and licence metadata |
| Library of Congress | Photographs, maps, manuscripts |
| The Met Open Access | Artworks and objects |
| Europeana | European cultural heritage (optional key) |
| OpenStreetMap Nominatim | Place search on the map |

## Deploy

Push to GitHub and import into Vercel. `vercel.json` already rewrites all routes to `index.html`.

## Structure

```
src/
  app/            App, providers, router
  components/     layout, common UI, cards
  features/       home, discover, timeline, world, archive, stories, thenNow, collections, article
  services/
    api/          one client per provider
    adapters/     provider data -> HistoricalItem
    queries/      TanStack Query hooks
  store/          Zustand (preferences in localStorage)
  lib/            Dexie (IndexedDB) and item cache
  data/           curated events, stories, periods, topics
```

## Accuracy rules built in

- Every item keeps `source`, `sourceUrl` and `license`.
- `dateKind` separates a dated event, an object's creation date, and an undated topic article.
- The timeline uses a small curated dataset; estimated dates are marked "c.".
- Then & Now only offers dated photos and tells the user the pair is their own choice.
