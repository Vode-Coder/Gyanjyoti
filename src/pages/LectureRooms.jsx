import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { rooms } from "../data/rooms";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState } from "../components/ui";
import RoomAvailability from "../components/RoomAvailability";
import { Users, Building2 } from "lucide-react";

const TYPES = ["Lecture Room", "Smart Classroom", "Seminar Hall", "Auditorium", "Conference Room"];

export default function LectureRooms() {
  const [params] = useSearchParams();
  const highlight = params.get("highlight");
  const [type, setType] = useState("All");

  const filtered = useMemo(() => (type === "All" ? rooms : rooms.filter((r) => r.type === type)), [type]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Lecture Rooms" }]} />
      <SectionHeader eyebrow="Facilities" title="Lecture Rooms & Classrooms" description="Browse rooms and check live availability by date." />

      <h2 className="font-display text-lg font-semibold text-ink dark:text-white mb-3">Check Availability</h2>
      <div className="mb-14">
        <RoomAvailability initialRoomId={highlight || undefined} />
      </div>

      <h2 className="font-display text-lg font-semibold text-ink dark:text-white mb-3">Room Directory</h2>
      <div className="flex flex-wrap gap-2 mb-6">
        <FilterPill active={type === "All"} onClick={() => setType("All")}>All</FilterPill>
        {TYPES.map((t) => (
          <FilterPill key={t} active={type === t} onClick={() => setType(t)}>{t}</FilterPill>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No rooms match this filter" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((r) => (
            <div
              key={r.id}
              id={`room-${r.id}`}
              className={`rounded-2xl border p-4 bg-white dark:bg-navy-800 transition-all ${
                highlight === r.id ? "border-kestrel-500 ring-2 ring-kestrel-500/30" : "border-ink/10 dark:border-white/10"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-semibold text-ink dark:text-white">{r.name}</h3>
                <span className="text-[11px] code-tag px-2 py-0.5 rounded-full bg-ink/5 dark:bg-white/10 text-ink-soft dark:text-white/50">{r.type}</span>
              </div>
              <p className="text-xs text-ink-soft dark:text-white/50 flex items-center gap-1 mb-1">
                <Building2 size={12} /> {r.building}, {r.floor}
              </p>
              <p className="text-xs text-ink-soft dark:text-white/50 flex items-center gap-1 mb-2">
                <Users size={12} /> Capacity {r.capacity}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {r.facilities.map((f) => (
                  <span key={f} className="text-[11px] px-2 py-0.5 rounded-full bg-ink/5 dark:bg-white/10 text-ink-soft dark:text-white/50">{f}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
