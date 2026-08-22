import { Link } from "react-router-dom";
import { ArrowRight, Bell, PartyPopper, Sparkles } from "lucide-react";
import { departments } from "../data/departments";
import { clubs } from "../data/clubs";
import { events } from "../data/events";
import { achievements } from "../data/achievements";
import { notices } from "../data/notices";
import DepartmentCard from "../components/DepartmentCard";
import ClubCard from "../components/ClubCard";
import EventCard from "../components/EventCard";
import AchievementCard from "../components/AchievementCard";
import StatCounter from "../components/StatCounter";
import { SectionHeader, Badge } from "../components/ui";
import { useApp } from "../context/AppContext";

export default function Home() {
  const { personalization } = useApp();
  const upcomingEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 4);
  const featuredClubs = clubs.slice(0, 4);
  const featuredDepartments = departments.slice(0, 4);
  const featuredAchievements = achievements.slice(0, 3);

  const personalizedEvents = personalization.branch
    ? events.filter((e) => e.branchFocus?.includes(personalization.branch)).slice(0, 4)
    : [];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-kestrel-500/20 blur-3xl" />
          <div className="absolute top-20 -left-32 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 pb-16 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-[fadeIn_0.6s_ease]">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold code-tag px-3 py-1.5 rounded-full bg-ink/5 dark:bg-white/10 text-ink-soft dark:text-white/60 mb-5">
              <Sparkles size={13} className="text-amber-500" /> Admissions open for 2027 batch
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink dark:text-white leading-[1.05]">
              Where builders, <br className="hidden sm:block" />
              defenders & <span className="text-kestrel-500">makers</span> begin.
            </h1>
            <p className="mt-5 text-ink-soft dark:text-white/60 text-base sm:text-lg max-w-lg">
              A modern digital campus platform — explore departments, join clubs, register for
              events, and personalize your Kestrel experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/departments"
                className="inline-flex items-center gap-2 rounded-xl bg-ink dark:bg-white text-paper dark:text-navy-950 font-semibold px-5 py-3 text-sm hover:opacity-90 transition-opacity"
              >
                Explore Departments <ArrowRight size={16} />
              </Link>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-xl border border-ink/15 dark:border-white/20 text-ink dark:text-white font-semibold px-5 py-3 text-sm hover:border-kestrel-400 transition-colors"
              >
                View Events
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden border border-ink/10 dark:border-white/10 shadow-2xl">
              <img src="https://picsum.photos/seed/hero-campus/900/700" alt="Kestrel Institute campus" className="w-full h-72 sm:h-96 object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden sm:block rounded-2xl bg-paper dark:bg-navy-800 border border-ink/10 dark:border-white/10 shadow-xl px-5 py-4">
              <p className="font-display text-2xl font-bold text-ink dark:text-white">94%</p>
              <p className="text-xs text-ink-soft dark:text-white/50">Placement rate, 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Announcement strip with infinite scrolling marquee */}
      <section className="border-y border-ink/10 dark:border-white/10 bg-paper-soft/60 dark:bg-navy-900/60 overflow-hidden py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold code-tag text-kestrel-600 dark:text-kestrel-400 bg-kestrel-500/10 dark:bg-kestrel-500/20 px-3 py-1.5 rounded-full shrink-0 z-10 shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-kestrel-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-kestrel-500"></span>
            </span>
            <Bell size={13} />
            <span>NOTICES</span>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-paper-soft/90 dark:from-navy-900/90 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-paper-soft/90 dark:from-navy-900/90 to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee flex items-center gap-8">
              {[...notices, ...notices].map((n, idx) => (
                <Link
                  key={`${n.id}-${idx}`}
                  to={`/notices?highlight=${n.id}`}
                  className="flex items-center gap-2 text-xs text-ink-soft dark:text-white/70 hover:text-kestrel-600 dark:hover:text-kestrel-400 transition-colors shrink-0 group"
                >
                  {n.pinned && (
                    <span className="bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[10px] font-semibold px-1.5 py-0.5 rounded">
                      PINNED
                    </span>
                  )}
                  <span className="font-medium text-ink dark:text-white group-hover:underline">
                    {n.title}
                  </span>
                  <span className="text-[11px] text-ink-soft/60 dark:text-white/40">
                    · {new Date(n.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {personalizedEvents.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14">
          <SectionHeader
            eyebrow="Recommended for you"
            title={`Picked for ${personalization.branch?.toUpperCase()} · ${personalization.year}`}
            description="Personalized using the branch and year you selected."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {personalizedEvents.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="rounded-3xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 px-6 sm:px-10 py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          <StatCounter value={9800} suffix="+" label="Students" />
          <StatCounter value={186} suffix="" label="Faculty" />
          <StatCounter value={8} suffix="" label="Departments" />
          <StatCounter value={150} suffix="+" label="Clubs & Societies" />
          <StatCounter value={210} suffix="+" label="Recruiters" />
          <StatCounter value={94} suffix="%" label="Placement rate" />
        </div>
      </section>

      {/* Upcoming events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <SectionHeader
          eyebrow="Don't miss out"
          title="Upcoming Events"
          description="Hackathons, workshops, and seminars happening across campus."
          action={
            <Link to="/events" className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {upcomingEvents.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </section>

      {/* Featured departments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <SectionHeader
          eyebrow="Academics"
          title="Featured Departments"
          action={
            <Link to="/departments" className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400 flex items-center gap-1">
              All departments <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredDepartments.map((d) => (
            <DepartmentCard key={d.id} dept={d} />
          ))}
        </div>
      </section>

      {/* Featured clubs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <SectionHeader
          eyebrow="Get involved"
          title="Featured Clubs"
          action={
            <Link to="/clubs" className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400 flex items-center gap-1">
              All clubs <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredClubs.map((c) => (
            <ClubCard key={c.id} club={c} />
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <SectionHeader
          eyebrow="Proud moments"
          title="Recent Achievements"
          action={
            <Link to="/achievements" className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid sm:grid-cols-3 gap-5">
          {featuredAchievements.map((a) => (
            <AchievementCard key={a.id} item={a} />
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="rounded-3xl bg-ink dark:bg-navy-800 border border-ink/10 dark:border-white/10 px-6 sm:px-12 py-12 sm:py-16 text-center relative overflow-hidden">
          <PartyPopper className="mx-auto text-amber-400 mb-4" size={28} />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-3">
            Your Kestrel journey starts with one click.
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-7 text-sm sm:text-base">
            Personalize your feed, join a club, or register for the next big event on campus.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/clubs" className="rounded-xl bg-white text-navy-950 font-semibold px-5 py-3 text-sm hover:opacity-90 transition-opacity">
              Join a Club
            </Link>
            <Link to="/library" className="rounded-xl border border-white/25 text-white font-semibold px-5 py-3 text-sm hover:border-white/50 transition-colors">
              Explore Library
            </Link>
            <Link to="/placements" className="rounded-xl border border-white/25 text-white font-semibold px-5 py-3 text-sm hover:border-white/50 transition-colors">
              Placements
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
