import { useState, useMemo } from "react";
import { departments } from "../data/departments";
import DepartmentCard from "../components/DepartmentCard";
import { Breadcrumbs, SectionHeader, EmptyState } from "../components/ui";
import { Search } from "lucide-react";

export default function Departments() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return departments;
    return departments.filter(
      (d) => d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Departments" }]} />
      <SectionHeader
        eyebrow="Academics"
        title="Departments"
        description="Eight departments spanning engineering, cybersecurity, and management."
        action={
          <div className="relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search departments…"
              className="rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 pl-9 pr-3 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500 w-56"
            />
          </div>
        }
      />
      {results.length === 0 ? (
        <EmptyState title="No departments match" description="Try a different search term." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map((d) => (
            <DepartmentCard key={d.id} dept={d} />
          ))}
        </div>
      )}
    </div>
  );
}
