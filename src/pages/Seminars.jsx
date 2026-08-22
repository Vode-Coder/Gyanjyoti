import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { events } from "../data/events";
import { departments } from "../data/departments";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState, Badge } from "../components/ui";
import { Calendar, Clock, MapPin, Mic } from "lucide-react";

const TYPES = ["Seminar", "Workshop", "Conference"];

export default function Seminars() {
  const [type, setType] = useState("All");
  const [dept, setDept] = useState("All");

  const items = useMemo(() => {
    return events
      .filter((e) => TYPES.includes(e.category))
      .filter((e) => type === "All" || e.category === type)
      .filter((e) => dept === "All" || e.department === dept)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [type, dept]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Seminars & Workshops" }]} />
      <SectionHeader eyebrow="Explore" title="Seminars & Workshops" description="Guest lectures, hands-on workshops, and expert talks." />

      <div className="flex flex-wrap gap-2 mb-3">
        <FilterPill active={type === "All"} onClick={() => setType("All")}>All types</FilterPill>
        {TYPES.map((t) => (
          <FilterPill key={t} active={type === t} onClick={() => setType(t)}>{t}</FilterPill>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={dept === "All"} onClick={() => setDept("All")}>All departments</FilterPill>
        {departments.map((d) => (
          <FilterPill key={d.id} active={dept === d.id} onClick={() => setDept(d.id)}>{d.code}</FilterPill>
        ))}
      </div>

      {items.length === 0 ? (
        <EmptyState title="No sessions match your filters" />
      ) : (
        <div className="space-y-4">
          {items.map((e) => (
            <div key={e.id} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-5 flex flex-col sm:flex-row gap-4">
              <img src={e.image} alt="" className="w-full sm:w-40 h-32 object-cover rounded-xl shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <Badge tone="teal">{e.category}</Badge>
                  <span className="text-xs text-ink-soft dark:text-white/40">{departments.find((d) => d.id === e.department)?.code}</span>
                </div>
                <h3 className="font-display font-semibold text-ink dark:text-white mb-1">{e.title}</h3>
                <p className="text-sm text-ink-soft dark:text-white/55 clamp-2 mb-3">{e.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-ink-soft dark:text-white/50">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {e.time}</span>
                  <span className="flex items-center gap-1"><MapPin size={12} /> {e.venue}</span>
                  {e.speakers.length > 0 && <span className="flex items-center gap-1"><Mic size={12} /> {e.speakers[0]}</span>}
                </div>
              </div>
              <Link to={`/events/${e.id}`} className="self-center shrink-0 rounded-xl bg-kestrel-500 text-white text-sm font-semibold px-4 py-2 hover:bg-kestrel-600 transition-colors text-center">
                Register
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
