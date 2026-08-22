import { useParams, Link } from "react-router-dom";
import { events } from "../data/events";
import { Breadcrumbs, Badge, EmptyState } from "../components/ui";
import RegistrationForm from "../components/RegistrationForm";
import { Calendar, Clock, MapPin, User } from "lucide-react";

export default function EventDetails() {
  const { id } = useParams();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <EmptyState title="Event not found" />
        <div className="text-center mt-4">
          <Link to="/events" className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400">← Back to Events</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="relative h-64 sm:h-80">
        <img src={event.image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 w-full">
            <Badge tone="amber">{event.category}</Badge>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-3">{event.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <Breadcrumbs items={[{ label: "Events", to: "/events" }, { label: event.title }]} />

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <p className="text-ink-soft dark:text-white/60 leading-relaxed mb-6">{event.description}</p>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-ink dark:text-white"><Calendar size={16} className="text-kestrel-500" /> {new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
              <div className="flex items-center gap-2 text-sm text-ink dark:text-white"><Clock size={16} className="text-kestrel-500" /> {event.time}</div>
              <div className="flex items-center gap-2 text-sm text-ink dark:text-white"><MapPin size={16} className="text-kestrel-500" /> {event.venue}</div>
              <div className="flex items-center gap-2 text-sm text-ink dark:text-white"><User size={16} className="text-kestrel-500" /> {event.organizer}</div>
            </div>

            {event.speakers.length > 0 && (
              <div>
                <h3 className="font-display font-semibold text-ink dark:text-white mb-2">Speakers</h3>
                <ul className="space-y-1">
                  {event.speakers.map((s) => (
                    <li key={s} className="text-sm text-ink-soft dark:text-white/60">• {s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-5 sticky top-24">
              <h3 className="font-display font-semibold text-ink dark:text-white mb-1">Register</h3>
              <p className="text-xs text-ink-soft dark:text-white/45 mb-4">Confirmation sent instantly to your email.</p>
              <RegistrationForm event={event} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
