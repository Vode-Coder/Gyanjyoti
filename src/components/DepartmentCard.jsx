import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { ArrowRight, Users } from "lucide-react";

export default function DepartmentCard({ dept }) {
  const Icon = Icons[dept.icon] || Icons.GraduationCap;
  return (
    <Link
      to={`/departments/${dept.id}`}
      className="group flex flex-col rounded-2xl overflow-hidden border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-36 overflow-hidden">
        <img src={dept.image} alt="" loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
        <span className="absolute bottom-3 left-3 code-tag text-xs text-white/80 bg-black/30 px-2 py-0.5 rounded-full">{dept.code}</span>
        <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 text-ink">
          <Icon size={17} />
        </span>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-semibold text-ink dark:text-white leading-snug mb-1">{dept.name}</h3>
        <p className="text-sm text-ink-soft dark:text-white/55 clamp-2 mb-3">{dept.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-ink-soft dark:text-white/40">
            <Users size={13} /> {dept.facultyCount} faculty
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-kestrel-600 dark:text-kestrel-400 group-hover:gap-1.5 transition-all">
            Explore <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}
