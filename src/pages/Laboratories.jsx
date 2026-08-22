import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { laboratories } from "../data/laboratories";
import { departments } from "../data/departments";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState } from "../components/ui";
import { Users, User } from "lucide-react";

export default function Laboratories() {
  const [params] = useSearchParams();
  const highlight = params.get("highlight");
  const [dept, setDept] = useState("All");

  const filtered = useMemo(
    () => (dept === "All" ? laboratories : laboratories.filter((l) => l.department === dept)),
    [dept]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Laboratories" }]} />
      <SectionHeader eyebrow="Facilities" title="Laboratories" description="Where coursework becomes hands-on practice." />

      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={dept === "All"} onClick={() => setDept("All")}>All departments</FilterPill>
        {departments.map((d) => (
          <FilterPill key={d.id} active={dept === d.id} onClick={() => setDept(d.id)}>{d.code}</FilterPill>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No labs for this department" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((l) => (
            <div
              key={l.id}
              id={`lab-${l.id}`}
              className={`rounded-2xl overflow-hidden border bg-white dark:bg-navy-800 transition-all ${
                String(highlight) === String(l.id) ? "border-kestrel-500 ring-2 ring-kestrel-500/30" : "border-ink/10 dark:border-white/10"
              }`}
            >
              <img src={l.image} alt="" className="h-36 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-display font-semibold text-ink dark:text-white mb-1">{l.name}</h3>
                <p className="text-sm text-ink-soft dark:text-white/55 clamp-2 mb-3">{l.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {l.equipment.map((e) => (
                    <span key={e} className="text-[11px] px-2 py-0.5 rounded-full bg-ink/5 dark:bg-white/10 text-ink-soft dark:text-white/50">{e}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-ink-soft dark:text-white/45">
                  <span className="flex items-center gap-1"><Users size={12} /> {l.capacity}</span>
                  <span className="flex items-center gap-1"><User size={12} /> {l.facultyInCharge}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
