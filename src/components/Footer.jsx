import { Link } from "react-router-dom";
import { Radar, AtSign, Share2, MessageCircle, Globe, Mail, MapPin, Phone } from "lucide-react";

const columns = [
  {
    title: "Academics",
    links: [
      { label: "Departments", to: "/departments" },
      { label: "Faculty Directory", to: "/faculty" },
      { label: "Laboratories", to: "/laboratories" },
      { label: "Lecture Rooms", to: "/rooms" },
    ],
  },
  {
    title: "Student Life",
    links: [
      { label: "Clubs & Societies", to: "/clubs" },
      { label: "Sports", to: "/sports" },
      { label: "Events", to: "/events" },
      { label: "Student Showcase", to: "/students" },
    ],
  },
  {
    title: "Facilities",
    links: [
      { label: "Library", to: "/library" },
      { label: "Campus Map", to: "/campus-map" },
      { label: "Gallery", to: "/student-life" },
      { label: "Placements", to: "/placements" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 dark:border-white/10 bg-paper-soft/60 dark:bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink dark:bg-white text-paper dark:text-navy-950">
                <Radar size={18} />
              </span>
              <span className="font-display font-semibold text-lg text-ink dark:text-white">Kestrel Institute</span>
            </Link>
            <p className="text-sm text-ink-soft dark:text-white/50 max-w-xs mb-4">
              A modern, research-driven campus for engineers, builders, and defenders — est. 1994.
            </p>
            <div className="flex items-center gap-3">
              {[AtSign, Share2, MessageCircle, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 dark:border-white/15 text-ink-soft dark:text-white/50 hover:text-kestrel-500 hover:border-kestrel-400 transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40 mb-3">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-ink-soft dark:text-white/60 hover:text-kestrel-500 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40 mb-3">Contact</p>
            <ul className="space-y-2.5 text-sm text-ink-soft dark:text-white/60">
              <li className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0" /> Sector 62, Tech Corridor, Ghaziabad, UP 201301</li>
              <li className="flex items-center gap-2"><Phone size={15} className="shrink-0" /> +91 120 456 7890</li>
              <li className="flex items-center gap-2"><Mail size={15} className="shrink-0" /> info@kestrel.edu</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-soft dark:text-white/40">
          <p>© {new Date().getFullYear()} Kestrel Institute of Technology. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-ink dark:hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-ink dark:hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
