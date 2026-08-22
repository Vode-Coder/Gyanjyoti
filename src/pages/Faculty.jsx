import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { faculty, designations } from "../data/faculty";
import { departments } from "../data/departments";
import FacultyCard from "../components/FacultyCard";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState } from "../components/ui";
import { Search } from "lucide-react";

export default function Faculty() {
  const [params] = useSearchParams();
  const highlight = params.get("highlight");
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [designation, setDesignation] = useState("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faculty.filter((f) => {
      const matchesQ = !q || f.name.toLowerCase().includes(q);
      const matchesDept = dept === "All" || f.department === dept;
      const matchesDesignation = designation === "All" || f.designation === designation;
      return matchesQ && matchesDept && matchesDesignation;
    });
  }, [query, dept, designation]);

  useEffect(() => {
    if (highlight) {
      setTimeout(() => {
        document.getElementById(`faculty-${highlight}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 200);
    }
  }, [highlight]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Faculty" }]} />
      <SectionHeader eyebrow="Academics" title="Faculty Directory" description="180+ faculty across eight departments." />

      <div className="relative mb-5">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search faculty by name…"
          className="w-full sm:w-96 rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 pl-9 pr-3 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <FilterPill active={dept === "All"} onClick={() => setDept("All")}>All departments</FilterPill>
        {departments.map((d) => (
          <FilterPill key={d.id} active={dept === d.id} onClick={() => setDept(d.id)}>{d.code}</FilterPill>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={designation === "All"} onClick={() => setDesignation("All")}>All designations</FilterPill>
        {designations.map((d) => (
          <FilterPill key={d} active={designation === d} onClick={() => setDesignation(d)}>{d}</FilterPill>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState title="No faculty match your filters" />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {results.map((f) => (
            <FacultyCard key={f.id} person={f} highlighted={String(highlight) === String(f.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
