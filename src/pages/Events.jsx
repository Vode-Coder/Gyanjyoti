import { useState, useMemo } from "react";
import { events, eventCategories } from "../data/events";
import EventCard from "../components/EventCard";
import FilterBar from "../components/FilterBar";
import { Breadcrumbs, SectionHeader, EmptyState } from "../components/ui";
import { Search } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Events() {
  const { personalization } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("soonest");
  const [onlyForMe, setOnlyForMe] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = events.filter((e) => {
      const matchesQ = !q || e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q);
      const matchesCat = category === "All" || e.category === category;
      const matchesMe = !onlyForMe || !personalization.branch || e.branchFocus?.includes(personalization.branch);
      return matchesQ && matchesCat && matchesMe;
    });
    list = list.sort((a, b) => (sort === "soonest" ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date)));
    return list;
  }, [query, category, sort, onlyForMe, personalization.branch]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Events" }]} />
      <SectionHeader eyebrow="Explore" title="Events" description="Technical, cultural, sports, and everything in between." />

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events…"
            className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 pl-9 pr-3 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 px-3.5 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
        >
          <option value="soonest">Soonest first</option>
          <option value="latest">Latest first</option>
        </select>
        {personalization.branch && (
          <button
            onClick={() => setOnlyForMe((v) => !v)}
            className={`rounded-xl px-3.5 py-2.5 text-sm font-medium border transition-colors ${
              onlyForMe ? "bg-amber-500 text-navy-950 border-amber-500" : "border-ink/15 dark:border-white/15 text-ink-soft dark:text-white/60"
            }`}
          >
            For {personalization.branch.toUpperCase()} only
          </button>
        )}
      </div>

      <FilterBar categories={eventCategories} activeCategory={category} onCategoryChange={setCategory} />

      {results.length === 0 ? (
        <EmptyState title="No events found" description="Try a different search term or filter." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      )}
    </div>
  );
}
