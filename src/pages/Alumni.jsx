import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { alumni } from "../data/alumni";
import { departments } from "../data/departments";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState } from "../components/ui";
import { Quote } from "lucide-react";

export default function Alumni() {
  const [params] = useSearchParams();
  const highlight = params.get("highlight");
  const [year, setYear] = useState("All");

  const years = useMemo(() => [...new Set(alumni.map((a) => a.gradYear))].sort((a, b) => b - a), []);
  const results = useMemo(
    () => (year === "All" ? alumni : alumni.filter((a) => a.gradYear === Number(year))),
    [year]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Alumni" }]} />
      <SectionHeader eyebrow="Beyond Kestrel" title="Alumni" description="Where our graduates are building today." />

      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={year === "All"} onClick={() => setYear("All")}>All years</FilterPill>
        {years.map((y) => (
          <FilterPill key={y} active={year === String(y)} onClick={() => setYear(String(y))}>{y}</FilterPill>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState title="No alumni for this year" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map((a) => {
            const dept = departments.find((d) => d.id === a.department);
            return (
              <div
                key={a.id}
                id={`alumni-${a.id}`}
                className={`rounded-2xl border bg-white dark:bg-navy-800 p-5 transition-all ${
                  String(highlight) === String(a.id) ? "border-kestrel-500 ring-2 ring-kestrel-500/30" : "border-ink/10 dark:border-white/10"
                }`}
              >
                <img src={a.image} alt="" className="h-16 w-16 rounded-full object-cover mb-3" />
                <h3 className="font-display font-semibold text-ink dark:text-white">{a.name}</h3>
                <p className="text-xs text-kestrel-600 dark:text-kestrel-400 font-medium">{a.role} @ {a.company}</p>
                <p className="text-xs text-ink-soft dark:text-white/45 mb-2">{dept?.code} · Class of {a.gradYear}</p>
                <Quote size={13} className="text-kestrel-400 mb-1" />
                <p className="text-xs text-ink-soft dark:text-white/60 italic clamp-3">{a.testimonial}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
