import { Link } from "react-router-dom";
import { studentLife, galleryImages } from "../data/gallery";
import { Breadcrumbs, SectionHeader } from "../components/ui";
import { Utensils, BedDouble, Bus, Wifi, Users, ArrowRight } from "lucide-react";

const cards = [
  { icon: Utensils, title: "Cafeteria", text: studentLife.cafeteria },
  { icon: BedDouble, title: "Hostel", text: studentLife.hostel },
  { icon: Bus, title: "Transport", text: studentLife.transport },
  { icon: Wifi, title: "Wi-Fi", text: studentLife.wifi },
  { icon: Users, title: "Student Activities", text: studentLife.activities },
];

export default function StudentLife() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Student Life" }]} />
      <SectionHeader eyebrow="Campus Life" title="Student Life & Gallery" description="What everyday life on campus looks like." />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {cards.map((c) => (
          <div key={c.title} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-5">
            <c.icon className="text-kestrel-500 mb-3" size={22} />
            <h3 className="font-display font-semibold text-ink dark:text-white mb-1.5">{c.title}</h3>
            <p className="text-sm text-ink-soft dark:text-white/55">{c.text}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl font-semibold text-ink dark:text-white">A glimpse of campus</h2>
        <Link to="/gallery" className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400 flex items-center gap-1">
          Full gallery <ArrowRight size={14} />
        </Link>
      </div>
      <div className="masonry">
        {galleryImages.slice(0, 6).map((g) => (
          <div key={g.id} className="rounded-2xl overflow-hidden border border-ink/10 dark:border-white/10">
            <img src={g.image} alt={g.caption} loading="lazy" className="w-full h-auto object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
