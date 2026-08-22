import { Link } from "react-router-dom";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Badge } from "./ui";

export default function EventCard({ event }) {
  return (
    <Link
      to={`/events/${event.id}`}
      className="group flex flex-col rounded-2xl overflow-hidden border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={event.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <Badge tone="amber">{event.category}</Badge>
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-semibold text-ink dark:text-white leading-snug mb-2 clamp-2">{event.title}</h3>
        <div className="mt-auto space-y-1.5 text-xs text-ink-soft dark:text-white/50">
          <p className="flex items-center gap-1.5">
            <Calendar size={13} /> {new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </p>
          <p className="flex items-center gap-1.5"><Clock size={13} /> {event.time}</p>
          <p className="flex items-center gap-1.5"><MapPin size={13} /> {event.venue}</p>
        </div>
      </div>
    </Link>
  );
}
