import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { notices, noticeCategories } from "../data/notices";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState, Modal, Badge } from "../components/ui";
import { Search, Pin, Bell } from "lucide-react";

export default function Notices() {
  const [params] = useSearchParams();
  const highlight = params.get("highlight");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [active, setActive] = useState(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = notices.filter((n) => {
      const matchesQ = !q || n.title.toLowerCase().includes(q);
      const matchesCat = category === "All" || n.category === category;
      return matchesQ && matchesCat;
    });
    list = [...list].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return sort === "newest" ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date);
    });
    return list;
  }, [query, category, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Notices" }]} />
      <SectionHeader eyebrow="Stay updated" title="Notice Center" description="Examinations, holidays, deadlines, and important announcements." />

      {/* Infinite Scrolling Marquee Banner */}
      <div className="mb-8 rounded-2xl border border-ink/10 dark:border-white/10 bg-paper-soft/80 dark:bg-navy-800/80 p-3 overflow-hidden shadow-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold code-tag text-amber-600 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-500/20 px-3 py-1.5 rounded-full shrink-0 z-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <Bell size={13} />
            <span>LIVE TICKER</span>
          </div>
          <div className="relative flex-1 overflow-hidden">
            <div className="animate-marquee flex items-center gap-8">
              {[...notices, ...notices].map((n, idx) => (
                <button
                  key={`ticker-${n.id}-${idx}`}
                  onClick={() => setActive(n)}
                  className="flex items-center gap-2 text-xs text-ink-soft dark:text-white/70 hover:text-kestrel-600 dark:hover:text-kestrel-400 transition-colors shrink-0 group text-left"
                >
                  <span className="font-semibold text-ink dark:text-white group-hover:underline">
                    [{n.category}] {n.title}
                  </span>
                  <span className="text-[11px] text-ink-soft/60 dark:text-white/40">
                    · {new Date(n.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notices…"
            className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 pl-9 pr-3 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
          />
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 px-3.5 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={category === "All"} onClick={() => setCategory("All")}>All</FilterPill>
        {noticeCategories.map((c) => (
          <FilterPill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterPill>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState title="No notices found" />
      ) : (
        <div className="space-y-2.5">
          {results.map((n) => (
            <button
              key={n.id}
              id={`notice-${n.id}`}
              onClick={() => setActive(n)}
              className={`w-full text-left rounded-xl border bg-white dark:bg-navy-800 p-4 flex items-center justify-between gap-3 hover:border-kestrel-400 transition-colors ${
                String(highlight) === String(n.id) ? "border-kestrel-500 ring-2 ring-kestrel-500/30" : "border-ink/10 dark:border-white/10"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {n.pinned && <Pin size={12} className="text-amber-500" />}
                  <Badge tone={n.pinned ? "amber" : "ink"}>{n.category}</Badge>
                </div>
                <p className="font-medium text-sm text-ink dark:text-white truncate">{n.title}</p>
              </div>
              <span className="text-xs text-ink-soft dark:text-white/40 shrink-0">
                {new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </span>
            </button>
          ))}
        </div>
      )}

      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title}>
        {active && (
          <div>
            <Badge tone={active.pinned ? "amber" : "ink"}>{active.category}</Badge>
            <p className="text-sm text-ink-soft dark:text-white/60 leading-relaxed mt-3">{active.description}</p>
            <p className="text-xs text-ink-soft dark:text-white/40 mt-4">
              Posted {new Date(active.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
