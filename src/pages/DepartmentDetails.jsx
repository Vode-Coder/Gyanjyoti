import { useParams, Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { departments } from "../data/departments";
import { faculty } from "../data/faculty";
import { events } from "../data/events";
import { achievements } from "../data/achievements";
import { Breadcrumbs, Badge, EmptyState } from "../components/ui";
import FacultyCard from "../components/FacultyCard";
import EventCard from "../components/EventCard";

export default function DepartmentDetails() {
  const { id } = useParams();
  const dept = departments.find((d) => d.id === id);

  if (!dept) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <EmptyState title="Department not found" description="This department doesn't exist. It may have been renamed." />
        <div className="text-center mt-4">
          <Link to="/departments" className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400">← Back to Departments</Link>
        </div>
      </div>
    );
  }

  const Icon = Icons[dept.icon] || Icons.GraduationCap;
  const deptFaculty = faculty.filter((f) => f.department === dept.id);
  const deptEvents = events.filter((e) => e.department === dept.id);
  const deptAchievements = achievements.filter((a) => deptFaculty.some((f) => a.student.includes(f.name)) || false);

  return (
    <div>
      <div className="relative h-64 sm:h-80">
        <img src={dept.image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 w-full">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 text-ink mb-3">
              <Icon size={22} />
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">{dept.name}</h1>
            <p className="text-white/70 text-sm mt-1">{dept.code} · HOD: {dept.hod}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <Breadcrumbs items={[{ label: "Departments", to: "/departments" }, { label: dept.code }]} />

        <div className="grid lg:grid-cols-3 gap-8 mb-14">
          <div className="lg:col-span-2">
            <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-3">Overview</h2>
            <p className="text-sm text-ink-soft dark:text-white/60 leading-relaxed mb-6">{dept.description}</p>

            <h3 className="font-display text-lg font-semibold text-ink dark:text-white mb-2">Courses Offered</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {dept.courses.map((c) => <Badge key={c}>{c}</Badge>)}
            </div>

            <h3 className="font-display text-lg font-semibold text-ink dark:text-white mb-2">Laboratories</h3>
            <div className="flex flex-wrap gap-2">
              {dept.labs.map((l) => <Badge key={l} tone="teal">{l}</Badge>)}
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-5 h-fit">
            <h3 className="font-display font-semibold text-ink dark:text-white mb-3">Contact</h3>
            <ul className="space-y-2 text-sm text-ink-soft dark:text-white/60">
              <li><span className="font-medium text-ink dark:text-white">HOD:</span> {dept.hod}</li>
              <li><span className="font-medium text-ink dark:text-white">Faculty:</span> {dept.facultyCount}</li>
              <li><span className="font-medium text-ink dark:text-white">Achievements:</span> {dept.achievements}</li>
              <li><span className="font-medium text-ink dark:text-white">Events / year:</span> {dept.events}</li>
              <li><span className="font-medium text-ink dark:text-white">Email:</span> {dept.id}@kestrel.edu</li>
            </ul>
          </div>
        </div>

        {deptFaculty.length > 0 && (
          <div className="mb-14">
            <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Faculty</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {deptFaculty.map((f) => <FacultyCard key={f.id} person={f} />)}
            </div>
          </div>
        )}

        {deptEvents.length > 0 && (
          <div>
            <h2 className="font-display text-xl font-semibold text-ink dark:text-white mb-4">Department Events</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {deptEvents.map((e) => <EventCard key={e.id} event={e} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
