import { Breadcrumbs, SectionHeader } from "../components/ui";
import { ShieldCheck, Target, Eye, Award } from "lucide-react";

const timeline = [
  { year: "1994", text: "Kestrel Institute founded with three founding departments: Mechanical, Civil, and Electrical." },
  { year: "2003", text: "Computer Science & Engineering department established; first computer labs built." },
  { year: "2012", text: "NAAC A+ accreditation achieved; Innovation Hub launched." },
  { year: "2019", text: "Dedicated Cybersecurity & Digital Forensics department and Cyber Range opened." },
  { year: "2024", text: "New Central Library wing and Aquatic Centre inaugurated." },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "About" }]} />
      <SectionHeader eyebrow="Who we are" title="About Kestrel Institute of Technology" />

      <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
        <div>
          <p className="text-ink-soft dark:text-white/60 mb-4 leading-relaxed">
            Kestrel Institute of Technology has, since 1994, grown from a three-department engineering
            college into a full-spectrum research and innovation campus spanning engineering,
            cybersecurity, and management. We believe engineers learn best by building, breaking, and
            defending real systems — not just reading about them.
          </p>
          <p className="text-ink-soft dark:text-white/60 leading-relaxed">
            Today, over 9,800 students across eight departments learn alongside 180+ faculty, in labs
            built for real practice: a live-fire cyber range, GPU compute clusters, and industrial
            robotics — not simulations.
          </p>
        </div>
        <img src="https://picsum.photos/seed/about-campus/800/560" alt="Campus grounds" className="rounded-3xl border border-ink/10 dark:border-white/10 w-full h-72 object-cover" />
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mb-16">
        <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-6">
          <Eye className="text-kestrel-500 mb-3" size={22} />
          <h3 className="font-display font-semibold text-ink dark:text-white mb-2">Vision</h3>
          <p className="text-sm text-ink-soft dark:text-white/55">
            To be a globally recognized centre for engineering education that produces builders who
            can also defend what they build.
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-6">
          <Target className="text-amber-500 mb-3" size={22} />
          <h3 className="font-display font-semibold text-ink dark:text-white mb-2">Mission</h3>
          <p className="text-sm text-ink-soft dark:text-white/55">
            Deliver hands-on, industry-aligned engineering and security education, backed by research
            and a culture of student-led innovation.
          </p>
        </div>
        <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-6">
          <ShieldCheck className="text-teal-500 mb-3" size={22} />
          <h3 className="font-display font-semibold text-ink dark:text-white mb-2">Accreditation</h3>
          <p className="text-sm text-ink-soft dark:text-white/55">
            NAAC A+ accredited, AICTE approved, and affiliated with the State University of
            Technology.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-16 items-center">
        <img src="https://picsum.photos/seed/principal/500/500" alt="Director portrait" className="rounded-2xl w-40 h-40 object-cover mx-auto lg:mx-0" />
        <div className="lg:col-span-2">
          <Award className="text-amber-500 mb-2" size={20} />
          <h3 className="font-display text-xl font-semibold text-ink dark:text-white mb-2">Director's Message</h3>
          <p className="text-sm text-ink-soft dark:text-white/60 leading-relaxed italic">
            "We measure success not by the exams our students clear, but by the systems they ship,
            the vulnerabilities they responsibly disclose, and the companies they go on to build.
            Kestrel exists to give every student the labs, mentorship, and room to do exactly that."
          </p>
          <p className="text-sm font-semibold text-ink dark:text-white mt-3">— Dr. Ashok Bhardwaj, Director</p>
        </div>
      </div>

      <SectionHeader eyebrow="Our journey" title="College History" />
      <div className="relative pl-6 border-l-2 border-ink/10 dark:border-white/10 space-y-8 mb-4">
        {timeline.map((t) => (
          <div key={t.year} className="relative">
            <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full bg-kestrel-500 ring-4 ring-paper dark:ring-navy-950" />
            <p className="code-tag text-sm font-semibold text-kestrel-600 dark:text-kestrel-400">{t.year}</p>
            <p className="text-sm text-ink-soft dark:text-white/60 mt-1">{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
