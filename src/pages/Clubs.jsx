import { useState, useMemo } from "react";
import { clubs, clubCategories } from "../data/clubs";
import ClubCard from "../components/ClubCard";
import { Breadcrumbs, SectionHeader, FilterPill, EmptyState } from "../components/ui";

export default function Clubs() {
  const [category, setCategory] = useState("All");

  const results = useMemo(
    () => (category === "All" ? clubs : clubs.filter((c) => c.category === category)),
    [category]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Clubs & Societies" }]} />
      <SectionHeader eyebrow="Get involved" title="Clubs & Societies" description="150+ students across 10 active clubs — find your people." />

      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={category === "All"} onClick={() => setCategory("All")}>All</FilterPill>
        {clubCategories.map((c) => (
          <FilterPill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterPill>
        ))}
      </div>

      {results.length === 0 ? (
        <EmptyState title="No clubs in this category" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map((c) => (
            <ClubCard key={c.id} club={c} />
          ))}
        </div>
      )}
    </div>
  );
}
