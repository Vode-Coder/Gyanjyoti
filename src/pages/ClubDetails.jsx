import { useParams, Link } from "react-router-dom";
import { clubs } from "../data/clubs";
import { events } from "../data/events";
import { Breadcrumbs, Badge, EmptyState } from "../components/ui";
import JoinClubForm from "../components/JoinClubForm";
import EventCard from "../components/EventCard";
import { Users, Trophy } from "lucide-react";

export default function ClubDetails() {
  const { id } = useParams();
  const club = clubs.find((c) => c.id === id);

  if (!club) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <EmptyState title="Club not found" />
        <div className="text-center mt-4">
          <Link to="/clubs" className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400">← Back to Clubs</Link>
        </div>
      </div>
    );
  }

  const clubEvents = events.filter((e) => club.events.includes(e.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Clubs & Societies", to: "/clubs" }, { label: club.name }]} />

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <img src={club.image} alt="" className="w-full h-64 object-cover rounded-2xl border border-ink/10 dark:border-white/10 mb-6" />
          <Badge>{club.category}</Badge>
          <h1 className="font-display text-3xl font-semibold text-ink dark:text-white mt-3 mb-3">{club.name}</h1>
          <p className="text-ink-soft dark:text-white/60 leading-relaxed mb-6">{club.description}</p>

          <div className="flex flex-wrap gap-4 text-sm text-ink-soft dark:text-white/55 mb-8">
            <span className="flex items-center gap-1.5"><Users size={15} /> {club.members} members</span>
            <span>Coordinator: {club.coordinator}</span>
          </div>

          {club.achievements.length > 0 && (
            <div className="mb-8">
              <h3 className="font-display font-semibold text-ink dark:text-white mb-3 flex items-center gap-1.5">
                <Trophy size={16} className="text-amber-500" /> Achievements
              </h3>
              <ul className="space-y-1.5">
                {club.achievements.map((a) => (
                  <li key={a} className="text-sm text-ink-soft dark:text-white/60">• {a}</li>
                ))}
              </ul>
            </div>
          )}

          {clubEvents.length > 0 && (
            <div>
              <h3 className="font-display font-semibold text-ink dark:text-white mb-3">Upcoming events by this club</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {clubEvents.map((e) => <EventCard key={e.id} event={e} />)}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-5 sticky top-24">
            <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Join {club.name}</h3>
            <p className="text-xs text-ink-soft dark:text-white/45 mb-4">Fill this out and the coordinator will follow up over email.</p>
            <JoinClubForm club={club} />
          </div>
        </div>
      </div>
    </div>
  );
}
