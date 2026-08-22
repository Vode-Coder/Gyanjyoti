import { useState, useMemo } from "react";
import { studentShowcase, showcaseCategories } from "../data/students";
import { departments } from "../data/departments";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState } from "../components/ui";

export default function StudentShowcase() {
  const [category, setCategory] = useState("All");
  const results = useMemo(
    () => (category === "All" ? studentShowcase : studentShowcase.filter((s) => s.category === category)),
    [category]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Student Showcase" }]} />
      <SectionHeader eyebrow="Proud moments" title="Student Showcase" description="Hackathon winners, toppers, champions, and creators." />

      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={category === "All"} onClick={() => setCategory("All")}>All</FilterPill>
        {showcaseCategories.map((c) => (
          <FilterPill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterPill>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState title="No students in this category" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map((s) => {
            const dept = departments.find((d) => d.id === s.department);
            return (
              <div key={s.id} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 overflow-hidden">
                <img src={s.image} alt="" className="h-40 w-full object-cover" />
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-kestrel-600 dark:text-kestrel-400 mb-1">{s.category}</p>
                  <h3 className="font-display font-semibold text-ink dark:text-white">{s.name}</h3>
                  <p className="text-xs text-ink-soft dark:text-white/50 mb-2">{dept?.code} · {s.year}</p>
                  <p className="text-sm font-medium text-amber-600 dark:text-amber-400 mb-1.5">{s.achievement}</p>
                  <p className="text-xs text-ink-soft dark:text-white/55 clamp-3">{s.story}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
