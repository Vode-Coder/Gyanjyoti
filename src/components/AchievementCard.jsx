import { Trophy } from "lucide-react";
import { Badge } from "./ui";

export default function AchievementCard({ item, highlighted }) {
  return (
    <div
      id={`achievement-${item.id}`}
      className={`rounded-2xl overflow-hidden border bg-white dark:bg-navy-800 transition-all ${
        highlighted ? "border-kestrel-500 ring-2 ring-kestrel-500/30" : "border-ink/10 dark:border-white/10"
      }`}
    >
      <div className="relative h-40">
        <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute top-3 left-3"><Badge tone="amber">{item.category}</Badge></div>
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-navy-950/70 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
          <Trophy size={12} /> {item.rank}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display font-semibold text-ink dark:text-white leading-snug mb-1">{item.title}</h3>
        <p className="text-xs text-kestrel-600 dark:text-kestrel-400 font-medium mb-2">{item.student}</p>
        <p className="text-sm text-ink-soft dark:text-white/55 clamp-2">{item.description}</p>
        <p className="text-xs text-ink-soft dark:text-white/35 mt-2">
          {new Date(item.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
        </p>
      </div>
    </div>
  );
}
