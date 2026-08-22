import { useSearchParams } from "react-router-dom";
import { libraryInfo } from "../data/library";
import { Breadcrumbs, SectionHeader } from "../components/ui";
import LibrarySearch from "../components/LibrarySearch";
import { Clock, Users, Info } from "lucide-react";
import { useEffect } from "react";

export default function Library() {
  const [params] = useSearchParams();
  const highlightId = params.get("highlight");

  useEffect(() => {
    if (highlightId) {
      setTimeout(() => {
        document.getElementById(`library-${highlightId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 200);
    }
  }, [highlightId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Library" }]} />
      <SectionHeader eyebrow="Facilities" title="Central Library" description="Search across books, e-books, journals, and research papers." />

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4 flex items-start gap-3">
          <Clock size={18} className="text-kestrel-500 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40">Opening hours</p>
            <p className="text-sm text-ink dark:text-white mt-0.5">{libraryInfo.openingHours}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4 flex items-start gap-3">
          <Users size={18} className="text-kestrel-500 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40">Reading room</p>
            <p className="text-sm text-ink dark:text-white mt-0.5">Capacity: {libraryInfo.readingRoomCapacity}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4 flex items-start gap-3">
          <Info size={18} className="text-kestrel-500 mt-0.5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40">Rules</p>
            <p className="text-sm text-ink dark:text-white mt-0.5">{libraryInfo.rules[0]}</p>
          </div>
        </div>
      </div>

      <LibrarySearch highlightId={highlightId} />

      <div className="mt-10 rounded-2xl border border-ink/10 dark:border-white/10 bg-paper-soft/60 dark:bg-navy-900 p-5">
        <h3 className="font-display font-semibold text-ink dark:text-white mb-2">Library Rules</h3>
        <ul className="space-y-1.5">
          {libraryInfo.rules.map((r) => (
            <li key={r} className="text-sm text-ink-soft dark:text-white/60">• {r}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
