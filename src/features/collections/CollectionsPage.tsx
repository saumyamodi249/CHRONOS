import { useState, type FormEvent } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { LuDownload, LuTrash2, LuFolderPlus, LuPlus } from "react-icons/lu";
import { db } from "../../lib/db";
import { PageHeader, Chip, EmptyState } from "../../components/common/ui";
import ItemCard from "../../components/cards/ItemCard";
import { formatYear } from "../../utils/year";
import { Link } from "react-router-dom";
import { linkFor } from "../../components/cards/ItemCard";
import { useExplorerStore } from "../../store/useExplorerStore";

async function setMembership(id: string, collectionId: number, on: boolean) {
  await db.saved.where("id").equals(id).modify((r) => {
    const s = new Set(r.collectionIds);
    if (on) s.add(collectionId); else s.delete(collectionId);
    r.collectionIds = [...s];
  });
}

async function deleteCollection(id: number) {
  await db.transaction("rw", db.collections, db.saved, async () => {
    await db.collections.delete(id);
    await db.saved.toCollection().modify((r) => { r.collectionIds = r.collectionIds.filter((c) => c !== id); });
  });
}

export default function CollectionsPage() {
  const saved = useLiveQuery(() => db.saved.orderBy("savedAt").reverse().toArray(), [], []);
  const collections = useLiveQuery(() => db.collections.orderBy("createdAt").toArray(), [], []);
  const events = useLiveQuery(() => db.events.orderBy("year").toArray(), [], []);
  const { collectionsTab: tab, collectionsFilter: filter, set } = useExplorerStore();
  const [name, setName] = useState("");
  const [evTitle, setEvTitle] = useState("");
  const [evYear, setEvYear] = useState("");
  const [evNote, setEvNote] = useState("");

  const shown = filter === "all" ? saved : saved.filter((r) => r.collectionIds.includes(filter));

  const addCollection = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await db.collections.add({ name: name.trim(), createdAt: Date.now() });
    setName("");
  };
  const addEvent = async (e: FormEvent) => {
    e.preventDefault();
    const y = Number(evYear);
    if (!evTitle.trim() || Number.isNaN(y) || evYear.trim() === "") return;
    await db.events.add({ title: evTitle.trim(), year: y, note: evNote.trim() || undefined, createdAt: Date.now() });
    setEvTitle(""); setEvYear(""); setEvNote("");
  };
  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ saved, collections, events }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chronos-collection.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  // Personal timeline: saved items with a real year (not undated topics) plus your own events.
  const timeline = [
    ...saved.filter((r) => r.item.year !== undefined && r.item.dateKind !== "topic").map((r) => ({ key: r.id, year: r.item.year!, title: r.item.title, note: `${r.item.source}${r.item.date ? ` · ${r.item.date}` : ""}`, to: linkFor(r.item), mine: false as const })),
    ...events.map((e) => ({ key: `e${e.id}`, year: e.year, title: e.title, note: e.note, to: undefined, mine: true as const, id: e.id })),
  ].sort((a, b) => a.year - b.year);

  return (
    <>
      <PageHeader eyebrow="My Collection" title="Your discoveries." description="Everything here is stored in this browser only (IndexedDB). It will not sync to other devices, so export a backup if it matters to you.">
        <div className="flex flex-wrap items-center gap-2">
          <Chip active={tab === "saved"} onClick={() => set({ collectionsTab: "saved" })}>Saved items ({saved.length})</Chip>
          <Chip active={tab === "timeline"} onClick={() => set({ collectionsTab: "timeline" })}>Personal timeline</Chip>
          <button onClick={exportJson} className="flex items-center gap-2 rounded-[10px] border border-white/15 px-4 py-2 text-xs text-muted hover:border-gold hover:text-ink md:ml-auto"><LuDownload size={14} /> Export JSON</button>
        </div>
      </PageHeader>

      <div className="pt-8">
        {tab === "saved" && (
          <>
            <div className="mb-8 flex flex-wrap items-center gap-2">
              <Chip active={filter === "all"} onClick={() => set({ collectionsFilter: "all" })}>All</Chip>
              {collections.map((c) => (
                <span key={c.id} className="inline-flex items-center gap-1">
                  <Chip active={filter === c.id} onClick={() => set({ collectionsFilter: c.id! })}>{c.name}</Chip>
                  <button aria-label={`Delete collection ${c.name}`} onClick={() => { if (filter === c.id) set({ collectionsFilter: "all" }); void deleteCollection(c.id!); }} className="rounded-[10px] p-1 text-faint hover:text-red-300"><LuTrash2 size={13} /></button>
                </span>
              ))}
              <form onSubmit={addCollection} className="flex w-full items-center gap-2 md:ml-2 md:w-auto">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New collection" aria-label="New collection name" className="h-9 flex-1 rounded-[10px] border border-white/12 bg-white/[0.03] px-3 text-xs outline-none focus:border-gold/60 md:w-40 md:flex-none" />
                <button aria-label="Create collection" className="flex h-9 items-center gap-1 rounded-[10px] border border-gold/50 px-3 text-xs text-gold-soft hover:bg-gold hover:text-bg"><LuFolderPlus size={14} /></button>
              </form>
            </div>

            {shown.length === 0 ? (
              <EmptyState title={saved.length ? "Nothing in this collection yet" : "No saved items yet"} hint="Use the bookmark on any card to save it here, then group it into collections." />
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {shown.map((r) => (
                  <div key={r.id}>
                    <ItemCard item={r.item} />
                    {collections.length > 0 && (
                      <details className="mt-2 text-xs text-muted">
                        <summary className="cursor-pointer py-1 hover:text-gold-soft">Add to collections</summary>
                        <div className="mt-1 space-y-1 rounded border border-white/[0.07] bg-card p-3">
                          {collections.map((c) => (
                            <label key={c.id} className="flex cursor-pointer items-center gap-2">
                              <input type="checkbox" className="accent-[#b99a65]" checked={r.collectionIds.includes(c.id!)} onChange={(e) => void setMembership(r.id, c.id!, e.target.checked)} />
                              {c.name}
                            </label>
                          ))}
                        </div>
                      </details>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {tab === "timeline" && (
          <div className="grid gap-8 md:gap-10 lg:grid-cols-[1fr_340px] lg:gap-12">
            <div>
              {timeline.length === 0 ? (
                <EmptyState title="Your timeline is empty" hint="Save dated items, or add your own events with the form. Undated articles are left out because they have no single year." />
              ) : (
                <ol className="relative border-l border-gold/30 pl-8">
                  {timeline.map((t) => (
                    <li key={t.key} className="relative pb-9">
                      <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-gold" />
                      <p className="font-serif text-3xl text-gold/90">{formatYear(t.year)}</p>
                      <div className="flex items-start gap-3">
                        {t.to ? <Link to={t.to} className="font-serif text-2xl text-ink hover:text-gold-soft">{t.title}</Link> : <p className="font-serif text-2xl text-ink">{t.title}</p>}
                        {t.mine && <button aria-label="Delete event" onClick={() => void db.events.delete((t as { id: number }).id)} className="mt-1.5 text-faint hover:text-red-300"><LuTrash2 size={14} /></button>}
                      </div>
                      {t.note && <p className="mt-1 text-xs text-muted">{t.note}</p>}
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <form onSubmit={addEvent} className="h-fit space-y-3 rounded-lg border border-white/[0.08] bg-card p-5">
              <p className="font-serif text-2xl">Add your own event</p>
              <input value={evTitle} onChange={(e) => setEvTitle(e.target.value)} placeholder="What happened?" aria-label="Event title" className="h-11 w-full rounded-[10px] border border-white/12 bg-white/[0.03] px-3 text-sm outline-none focus:border-gold/60" />
              <input value={evYear} onChange={(e) => setEvYear(e.target.value)} placeholder="Year (negative for BCE)" inputMode="numeric" aria-label="Year" className="h-11 w-full rounded-[10px] border border-white/12 bg-white/[0.03] px-3 text-sm outline-none focus:border-gold/60" />
              <textarea value={evNote} onChange={(e) => setEvNote(e.target.value)} placeholder="Note or source (optional)" aria-label="Note" rows={3} className="w-full rounded-[10px] border border-white/12 bg-white/[0.03] px-3 py-2 text-sm outline-none focus:border-gold/60" />
              <button className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-gold py-3 text-xs font-semibold text-[#101012] hover:bg-gold-soft"><LuPlus size={14} /> Add to timeline</button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
