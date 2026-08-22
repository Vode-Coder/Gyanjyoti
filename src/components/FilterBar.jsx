import { FilterPill } from "./ui";

export default function FilterBar({ categories, activeCategory, onCategoryChange, extra }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-8">
      <FilterPill active={activeCategory === "All"} onClick={() => onCategoryChange("All")}>All</FilterPill>
      {categories.map((c) => (
        <FilterPill key={c} active={activeCategory === c} onClick={() => onCategoryChange(c)}>{c}</FilterPill>
      ))}
      {extra}
    </div>
  );
}
