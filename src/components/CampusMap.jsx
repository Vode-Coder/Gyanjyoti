import { useState, useMemo } from "react";
import { Search, MapPin, X } from "lucide-react";
import { FilterPill } from "./ui";

const LOCATIONS = [
  { id: "gate", name: "Main Gate", category: "Access", x: 50, y: 92, info: "24/7 security check-in. Visitor passes issued here." },
  { id: "block-a", name: "Academic Block A", category: "Academic", x: 25, y: 55, info: "CSE & IT departments, Innovation Hub, lecture rooms A101–A210." },
  { id: "block-b", name: "Academic Block B", category: "Academic", x: 42, y: 40, info: "ECE & Mechanical departments, Seminar Hall 1." },
  { id: "block-c", name: "Academic Block C", category: "Academic", x: 60, y: 32, info: "Cybersecurity dept, Cyber Range, Seminar Hall 2." },
  { id: "library", name: "Central Library", category: "Facility", x: 35, y: 68, info: "Open 8 AM–10 PM. Reading room capacity: 220." },
  { id: "labs", name: "Laboratory Complex", category: "Academic", x: 68, y: 55, info: "Robotics, structural testing, and embedded systems labs." },
  { id: "auditorium", name: "Main Auditorium", category: "Facility", x: 50, y: 22, info: "600-seat venue for conferences, convocation, and cultural fests." },
  { id: "sports", name: "Sports Complex", category: "Recreation", x: 80, y: 70, info: "Football ground, courts, gym, and swimming pool." },
  { id: "cafeteria", name: "Cafeteria", category: "Facility", x: 55, y: 60, info: "Multi-cuisine dining, open 7 AM–10 PM." },
  { id: "hostel", name: "Hostel Blocks", category: "Residential", x: 82, y: 30, info: "Separate boys' and girls' hostels, capacity 3,200." },
  { id: "parking", name: "Parking Zone", category: "Access", x: 15, y: 85, info: "Covered two- and four-wheeler parking." },
];

const CATEGORIES = [...new Set(LOCATIONS.map((l) => l.category))];

export default function CampusMap() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOCATIONS.filter((l) => {
      const matchQ = !q || l.name.toLowerCase().includes(q);
      const matchCat = category === "All" || l.category === category;
      return matchQ && matchCat;
    });
  }, [query, category]);

  const visibleIds = new Set(visible.map((l) => l.id));

  return (
    <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 overflow-hidden">
      <div className="p-4 border-b border-ink/10 dark:border-white/10">
        <div className="relative mb-3">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a location (e.g. library, hostel)…"
            className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 pl-9 pr-3 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterPill active={category === "All"} onClick={() => setCategory("All")}>All</FilterPill>
          {CATEGORIES.map((c) => (
            <FilterPill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterPill>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_280px]">
        <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-paper-soft dark:bg-navy-900">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            <rect x="2" y="2" width="96" height="96" rx="4" fill="none" stroke="currentColor" className="text-ink/10 dark:text-white/10" strokeWidth="0.5" />
            <path d="M50 92 L50 55 M25 55 L82 55 M42 40 L42 55 M60 32 L60 55" stroke="currentColor" className="text-ink/15 dark:text-white/15" strokeWidth="1" strokeDasharray="2 2" fill="none" />
            {LOCATIONS.map((loc) => {
              const dim = !visibleIds.has(loc.id);
              const isSelected = selected?.id === loc.id;
              return (
                <g
                  key={loc.id}
                  transform={`translate(${loc.x} ${loc.y})`}
                  className={`cursor-pointer transition-opacity ${dim ? "opacity-25" : "opacity-100"}`}
                  onClick={() => setSelected(loc)}
                >
                  <circle r={isSelected ? 4 : 3} className={isSelected ? "fill-amber-500" : "fill-kestrel-500"} stroke="white" strokeWidth="0.6" />
                  <text y="-5" textAnchor="middle" className="fill-ink dark:fill-white" style={{ fontSize: "2.6px", fontWeight: 600 }}>
                    {loc.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="p-4 border-t lg:border-t-0 lg:border-l border-ink/10 dark:border-white/10">
          {selected ? (
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="font-display font-semibold text-ink dark:text-white flex items-center gap-1.5">
                  <MapPin size={15} className="text-kestrel-500" /> {selected.name}
                </h4>
                <button onClick={() => setSelected(null)} aria-label="Close" className="text-ink-soft dark:text-white/40">
                  <X size={15} />
                </button>
              </div>
              <span className="inline-block text-xs px-2 py-0.5 rounded-full bg-ink/5 dark:bg-white/10 text-ink-soft dark:text-white/50 mb-2">
                {selected.category}
              </span>
              <p className="text-sm text-ink-soft dark:text-white/60">{selected.info}</p>
            </div>
          ) : (
            <p className="text-sm text-ink-soft dark:text-white/40">
              Tap a marker on the map, or use the list below, to see details about a location.
            </p>
          )}
          <div className="mt-4 pt-4 border-t border-ink/10 dark:border-white/10 space-y-1 max-h-52 overflow-y-auto">
            {visible.map((l) => (
              <button
                key={l.id}
                onClick={() => setSelected(l)}
                className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors ${
                  selected?.id === l.id ? "bg-kestrel-500/10 text-kestrel-600 dark:text-kestrel-400" : "text-ink-soft dark:text-white/50 hover:bg-ink/5 dark:hover:bg-white/5"
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
