import { alumni } from "../data/alumni";
import { Breadcrumbs, SectionHeader } from "../components/ui";
import StatCounter from "../components/StatCounter";
import { Quote } from "lucide-react";

const recruiters = ["Nimbus Cloud", "Vertex Labs", "Fintrail", "SentinelSec", "GridScale Energy", "Meridian Infra", "Loopstack", "Torque Robotics", "Datastream Inc.", "Orbit Systems"];

const internships = [
  { company: "Nimbus Cloud", role: "SDE Intern", eligibility: "CSE/IT, CGPA 7+", duration: "6 months", deadline: "2026-09-10" },
  { company: "SentinelSec", role: "SOC Analyst Intern", eligibility: "Cybersecurity, CGPA 7+", duration: "3 months", deadline: "2026-09-15" },
  { company: "GridScale Energy", role: "Power Systems Intern", eligibility: "EEE, CGPA 6.5+", duration: "4 months", deadline: "2026-09-20" },
  { company: "Torque Robotics", role: "Robotics Intern", eligibility: "Mechanical, CGPA 7+", duration: "6 months", deadline: "2026-09-25" },
];

const training = ["Aptitude & Quantitative Training", "Technical Interview Preparation", "Soft Skills & Communication", "Mock Interview Panels with Alumni"];

export default function Placements() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Placements" }]} />
      <SectionHeader eyebrow="Career" title="Placement & Career" description="Where Kestrel graduates go next." />

      <div className="rounded-3xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 px-6 sm:px-10 py-10 grid grid-cols-2 sm:grid-cols-5 gap-8 mb-14">
        <StatCounter value={94} suffix="%" label="Placement rate" />
        <StatCounter value={42} suffix=" LPA" label="Highest package" />
        <StatCounter value={9.8} suffix=" LPA" label="Average package" />
        <StatCounter value={8.2} suffix=" LPA" label="Median package" />
        <StatCounter value={210} suffix="+" label="Recruiters" />
      </div>

      <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Recruiters</h2>
      <div className="flex flex-wrap gap-3 mb-14">
        {recruiters.map((r) => (
          <span key={r} className="rounded-xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 px-4 py-2.5 text-sm font-medium text-ink dark:text-white">
            {r}
          </span>
        ))}
      </div>

      <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Internship Opportunities</h2>
      <div className="grid sm:grid-cols-2 gap-4 mb-14">
        {internships.map((i) => (
          <div key={i.company + i.role} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4">
            <p className="font-display font-semibold text-ink dark:text-white">{i.role}</p>
            <p className="text-sm text-kestrel-600 dark:text-kestrel-400 font-medium mb-2">{i.company}</p>
            <p className="text-xs text-ink-soft dark:text-white/50">Eligibility: {i.eligibility}</p>
            <p className="text-xs text-ink-soft dark:text-white/50">Duration: {i.duration}</p>
            <p className="text-xs text-coral-500 font-medium mt-1">
              Apply by {new Date(i.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            </p>
          </div>
        ))}
      </div>

      <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Training Programs</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        {training.map((t) => (
          <div key={t} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4 text-sm font-medium text-ink dark:text-white">
            {t}
          </div>
        ))}
      </div>

      <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Alumni Success Stories</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {alumni.slice(0, 4).map((a) => (
          <div key={a.id} className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-4">
            <div className="flex items-center gap-3 mb-3">
              <img src={a.image} alt="" className="h-11 w-11 rounded-full object-cover" />
              <div>
                <p className="font-semibold text-sm text-ink dark:text-white">{a.name}</p>
                <p className="text-xs text-ink-soft dark:text-white/50">{a.role} @ {a.company}</p>
              </div>
            </div>
            <Quote size={14} className="text-kestrel-400 mb-1" />
            <p className="text-xs text-ink-soft dark:text-white/60 italic">{a.testimonial}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
