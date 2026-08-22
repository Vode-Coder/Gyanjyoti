import { useState, useMemo } from "react";
import { achievements, achievementCategories } from "../data/achievements";
import AchievementCard from "../components/AchievementCard";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState } from "../components/ui";

export default function Achievements() {
  const [category, setCategory] = useState("All");

  const results = useMemo(
    () => (category === "All" ? achievements : achievements.filter((a) => a.category === category)),
    [category]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Achievements" }]} />
      <SectionHeader eyebrow="Proud moments" title="Achievements" description="Academic, sports, research, and innovation wins from across campus." />

      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={category === "All"} onClick={() => setCategory("All")}>All</FilterPill>
        {achievementCategories.map((c) => (
          <FilterPill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterPill>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState title="No achievements in this category" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((a) => (
            <AchievementCard key={a.id} item={a} highlighted={false} />
          ))}
        </div>
      )}
    </div>
  );
}
