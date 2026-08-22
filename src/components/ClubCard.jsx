import { Link } from "react-router-dom";
import { Users, ArrowRight } from "lucide-react";
import { Badge } from "./ui";

export default function ClubCard({ club }) {
  return (
    <div className="group flex flex-col rounded-2xl overflow-hidden border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative h-40 overflow-hidden">
        <img src={club.image} alt="" loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3"><Badge>{club.category}</Badge></div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-semibold text-ink dark:text-white mb-1">{club.name}</h3>
        <p className="text-sm text-ink-soft dark:text-white/55 clamp-2 mb-3">{club.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-ink-soft dark:text-white/40">
            <Users size={13} /> {club.members} members
          </span>
          <Link
            to={`/clubs/${club.id}`}
            className="flex items-center gap-1 text-xs font-semibold text-kestrel-600 dark:text-kestrel-400 hover:gap-1.5 transition-all"
          >
            Explore <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}
