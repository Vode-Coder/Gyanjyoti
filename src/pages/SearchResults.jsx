import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { globalSearch } from "../utils/search";
import { Breadcrumbs, SectionHeader, EmptyState } from "../components/ui";

export default function SearchResults() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");

  useEffect(() => setQuery(params.get("q") || ""), [params]);

  const groups = useMemo(() => globalSearch(query), [query]);

  function onSubmit(e) {
    e.preventDefault();
    setParams(query ? { q: query } : {});
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <SectionHeader eyebrow="Find anything" title="Search Kestrel" />

      <form onSubmit={onSubmit} className="relative mb-8">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search departments, events, faculty, library, rooms…"
          className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 pl-11 pr-4 py-3.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
        />
      </form>

      {!query.trim() && <p className="text-sm text-ink-soft dark:text-white/40">Start typing to search across the whole site.</p>}
      {query.trim() && groups.length === 0 && (
        <EmptyState title="No results" description={`Nothing matched "${query}".`} />
      )}

      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.type}>
            <h3 className="code-tag text-xs uppercase tracking-widest text-ink-soft dark:text-white/40 mb-2">{group.type}</h3>
            <div className="space-y-1.5">
              {group.items.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 px-4 py-3 hover:border-kestrel-400 transition-colors"
                >
                  <span>
                    <span className="block text-sm font-medium text-ink dark:text-white">{item.title}</span>
                    {item.subtitle && <span className="block text-xs text-ink-soft dark:text-white/40">{item.subtitle}</span>}
                  </span>
                  <ArrowRight size={14} className="text-ink-soft dark:text-white/30" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
