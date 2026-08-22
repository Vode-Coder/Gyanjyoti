import { useState } from "react";
import { sportsFacilities, sportsTeams, coaches, matches, players, leaderboard } from "../data/sports";
import { Breadcrumbs, SectionHeader, FilterPill, Badge } from "../components/ui";
import { Trophy, MapPin, Users2 } from "lucide-react";

export default function Sports() {
  const [facilityType, setFacilityType] = useState("All");
  const filteredFacilities = facilityType === "All" ? sportsFacilities : sportsFacilities.filter((f) => f.type === facilityType);
  const [sortKey, setSortKey] = useState("points");
  const sortedLeaderboard = [...leaderboard].sort((a, b) => b[sortKey] - a[sortKey]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Sports" }]} />
      <SectionHeader eyebrow="Campus Life" title="Sports" description="Facilities, teams, coaches, and live standings." />

      {/* Facilities */}
      <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-3">Facilities</h2>
      <div className="flex gap-2 mb-4">
        {["All", "Indoor", "Outdoor"].map((t) => (
          <FilterPill key={t} active={facilityType === t} onClick={() => setFacilityType(t)}>{t}</FilterPill>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        {filteredFacilities.map((f) => (
          <div key={f.id} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4">
            <Badge tone={f.type === "Indoor" ? "teal" : "amber"}>{f.type}</Badge>
            <h3 className="font-display font-semibold text-ink dark:text-white mt-2 mb-1">{f.name}</h3>
            <p className="text-xs text-ink-soft dark:text-white/50 flex items-center gap-1 mb-1"><MapPin size={12} /> {f.location}</p>
            <p className="text-xs text-ink-soft dark:text-white/50 mb-2">Capacity: {f.capacity}</p>
            <p className="text-xs text-teal-600 dark:text-teal-400 font-medium">{f.availability}</p>
          </div>
        ))}
      </div>

      {/* Teams & Coaches */}
      <div className="grid lg:grid-cols-2 gap-10 mb-14">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Teams</h2>
          <div className="space-y-3">
            {sportsTeams.map((t) => (
              <div key={t.id} className="rounded-xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4 flex items-center justify-between">
                <div>
                  <p className="font-display font-semibold text-ink dark:text-white">{t.name}</p>
                  <p className="text-xs text-ink-soft dark:text-white/50">{t.sport} · Coach {t.coach} · {t.players} players</p>
                </div>
                {t.achievements[0] && <Badge tone="amber">{t.achievements[0]}</Badge>}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Coaches</h2>
          <div className="grid grid-cols-2 gap-3">
            {coaches.map((c) => (
              <div key={c.id} className="rounded-xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4 flex items-center gap-3">
                <img src={c.image} alt="" className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm text-ink dark:text-white">{c.name}</p>
                  <p className="text-xs text-ink-soft dark:text-white/50">{c.sport} · {c.experience}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Matches */}
      <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Matches</h2>
      <div className="grid sm:grid-cols-2 gap-4 mb-14">
        {matches.map((m) => (
          <div key={m.id} className="rounded-xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4">
            <div className="flex items-center justify-between mb-1">
              <Badge tone={m.status === "upcoming" ? "kestrel" : "ink"}>{m.status === "upcoming" ? "Upcoming" : "Completed"}</Badge>
              <span className="text-xs text-ink-soft dark:text-white/40">{new Date(m.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
            </div>
            <p className="font-medium text-sm text-ink dark:text-white">{m.teams}</p>
            <p className="text-xs text-ink-soft dark:text-white/50 mt-1">{m.venue}</p>
            {m.result && <p className="text-xs text-teal-600 dark:text-teal-400 font-semibold mt-1">{m.result}</p>}
          </div>
        ))}
      </div>

      {/* Player profiles */}
      <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Player Profiles</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        {players.map((p) => (
          <div key={p.id} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4 text-center">
            <img src={p.image} alt="" className="h-16 w-16 rounded-full object-cover mx-auto mb-2" />
            <p className="font-display font-semibold text-sm text-ink dark:text-white">{p.name}</p>
            <p className="text-xs text-ink-soft dark:text-white/50">{p.sport} · {p.position}</p>
            <p className="text-xs text-kestrel-600 dark:text-kestrel-400 mt-1">{p.stats}</p>
          </div>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl font-semibold text-ink dark:text-white flex items-center gap-2">
          <Trophy size={18} className="text-amber-500" /> Leaderboard
        </h2>
        <div className="flex gap-2">
          {["points", "wins"].map((k) => (
            <FilterPill key={k} active={sortKey === k} onClick={() => setSortKey(k)}>Sort by {k}</FilterPill>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-paper-soft dark:bg-navy-700 text-ink-soft dark:text-white/50 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-3">Rank</th>
              <th className="text-left px-4 py-3">Team</th>
              <th className="text-left px-4 py-3 hidden sm:table-cell">Sport</th>
              <th className="text-left px-4 py-3">W</th>
              <th className="text-left px-4 py-3">L</th>
              <th className="text-left px-4 py-3">Pts</th>
            </tr>
          </thead>
          <tbody>
            {sortedLeaderboard.map((row, i) => (
              <tr key={row.team} className="border-t border-ink/5 dark:border-white/5">
                <td className="px-4 py-3 font-semibold text-ink dark:text-white">#{i + 1}</td>
                <td className="px-4 py-3 flex items-center gap-1.5 text-ink dark:text-white"><Users2 size={13} className="text-ink-soft dark:text-white/40" />{row.team}</td>
                <td className="px-4 py-3 hidden sm:table-cell text-ink-soft dark:text-white/50">{row.sport}</td>
                <td className="px-4 py-3 text-ink-soft dark:text-white/50">{row.wins}</td>
                <td className="px-4 py-3 text-ink-soft dark:text-white/50">{row.losses}</td>
                <td className="px-4 py-3 font-semibold text-kestrel-600 dark:text-kestrel-400">{row.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
