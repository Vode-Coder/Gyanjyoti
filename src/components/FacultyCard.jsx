import { Mail, BookOpen } from "lucide-react";
import { departments } from "../data/departments";

export default function FacultyCard({ person, highlighted }) {
  const dept = departments.find((d) => d.id === person.department);
  return (
    <div
      id={`faculty-${person.id}`}
      className={`rounded-2xl border bg-white dark:bg-navy-800 p-4 flex gap-4 transition-all ${
        highlighted ? "border-kestrel-500 ring-2 ring-kestrel-500/30" : "border-ink/10 dark:border-white/10"
      }`}
    >
      <img src={person.image} alt="" loading="lazy" className="h-16 w-16 rounded-xl object-cover shrink-0" />
      <div className="min-w-0">
        <h3 className="font-display font-semibold text-ink dark:text-white leading-tight">{person.name}</h3>
        <p className="text-xs text-kestrel-600 dark:text-kestrel-400 font-medium mt-0.5">{person.designation}</p>
        <p className="text-xs text-ink-soft dark:text-white/45 mt-0.5">{dept?.code} · {person.qualification}</p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {person.expertise.map((e) => (
            <span key={e} className="text-[11px] px-2 py-0.5 rounded-full bg-ink/5 dark:bg-white/10 text-ink-soft dark:text-white/55">
              {e}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-2.5 text-xs text-ink-soft dark:text-white/40">
          <span className="flex items-center gap-1"><Mail size={12} /> {person.email}</span>
          <span className="flex items-center gap-1"><BookOpen size={12} /> {person.publications} pubs</span>
        </div>
      </div>
    </div>
  );
}
