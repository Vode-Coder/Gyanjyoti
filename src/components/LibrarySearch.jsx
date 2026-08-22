import { useState, useMemo } from "react";
import { Search, X, CheckCircle2, XCircle } from "lucide-react";
import { libraryResources, libraryResourceTypes, librarySubjects } from "../data/library";
import { FilterPill, EmptyState } from "./ui";

export default function LibrarySearch({ highlightId }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [subject, setSubject] = useState("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return libraryResources.filter((r) => {
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q) ||
        r.isbn.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q);
      const matchesType = type === "All" || r.type === type;
      const matchesSubject = subject === "All" || r.subject === subject;
      return matchesQuery && matchesType && matchesSubject;
    });
  }, [query, type, subject]);

  return (
    <div>
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, author, ISBN, or subject…"
          className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 pl-10 pr-9 py-3 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40">
            <X size={16} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-2">
        <FilterPill active={type === "All"} onClick={() => setType("All")}>All types</FilterPill>
        {libraryResourceTypes.map((t) => (
          <FilterPill key={t} active={type === t} onClick={() => setType(t)}>{t}</FilterPill>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-5">
        <FilterPill active={subject === "All"} onClick={() => setSubject("All")}>All subjects</FilterPill>
        {librarySubjects.map((s) => (
          <FilterPill key={s} active={subject === s} onClick={() => setSubject(s)}>{s}</FilterPill>
        ))}
      </div>

      <p className="text-xs text-ink-soft dark:text-white/40 mb-3">{results.length} resource{results.length !== 1 ? "s" : ""} found</p>

      {results.length === 0 ? (
        <EmptyState title="No matching resources" description="Try a different title, author, or clear your filters." />
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          {results.map((r) => (
            <div
              key={r.id}
              id={`library-${r.id}`}
              className={`rounded-xl border p-4 bg-white dark:bg-navy-800 transition-all ${
                highlightId === String(r.id) ? "border-kestrel-500 ring-2 ring-kestrel-500/30" : "border-ink/10 dark:border-white/10"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="font-display font-semibold text-sm text-ink dark:text-white leading-snug">{r.title}</h4>
                <span className="text-[10px] shrink-0 code-tag px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/10 text-ink-soft dark:text-white/50">
                  {r.type}
                </span>
              </div>
              <p className="text-xs text-ink-soft dark:text-white/50">{r.author}</p>
              <p className="text-[11px] code-tag text-ink-soft/70 dark:text-white/30 mt-1">ISBN {r.isbn}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-ink/5 dark:bg-white/10 text-ink-soft dark:text-white/50">{r.subject}</span>
                {r.available ? (
                  <span className="flex items-center gap-1 text-[11px] font-medium text-teal-600 dark:text-teal-400">
                    <CheckCircle2 size={12} /> Available ({r.copies})
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[11px] font-medium text-coral-500">
                    <XCircle size={12} /> Checked out
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
