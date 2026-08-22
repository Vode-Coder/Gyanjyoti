import { useState } from "react";
import { rooms, getRoomSchedule } from "../data/rooms";
import { CalendarDays } from "lucide-react";

const STATUS_STYLE = {
  available: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/30",
  scheduled: "bg-coral-500/10 text-coral-500 border-coral-500/30",
  break: "bg-ink/5 text-ink-soft dark:bg-white/5 dark:text-white/40 border-ink/10 dark:border-white/10",
};

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function RoomAvailability({ initialRoomId }) {
  const [roomId, setRoomId] = useState(initialRoomId || rooms[0].id);
  const [date, setDate] = useState(todayStr());

  const room = rooms.find((r) => r.id === roomId);
  const schedule = getRoomSchedule(roomId, date);

  return (
    <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-5">
      <div className="grid sm:grid-cols-2 gap-3 mb-5">
        <label className="block">
          <span className="block text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40 mb-1.5">
            Select room
          </span>
          <select
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 px-3.5 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
          >
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>{r.name} — {r.building}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="block text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40 mb-1.5">
            Select date
          </span>
          <div className="relative">
            <CalendarDays size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft dark:text-white/40" />
            <input
              type="date"
              value={date}
              min={todayStr()}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 pl-9 pr-3 py-2.5 text-sm text-ink dark:text-white outline-none focus:border-kestrel-500"
            />
          </div>
        </label>
      </div>

      {room && (
        <div className="mb-4 flex flex-wrap gap-2 text-xs text-ink-soft dark:text-white/50">
          <span className="code-tag px-2 py-1 rounded-full bg-ink/5 dark:bg-white/10">{room.type}</span>
          <span className="px-2 py-1 rounded-full bg-ink/5 dark:bg-white/10">Capacity: {room.capacity}</span>
          {room.facilities.map((f) => (
            <span key={f} className="px-2 py-1 rounded-full bg-ink/5 dark:bg-white/10">{f}</span>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {schedule.map(({ slot, status }) => (
          <div key={slot} className={`rounded-xl border px-3 py-2.5 text-sm ${STATUS_STYLE[status]}`}>
            <p className="code-tag text-xs">{slot}</p>
            <p className="font-semibold capitalize mt-0.5">{status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
