import { useState, useMemo, useEffect, useCallback } from "react";
import { galleryImages, galleryCategories } from "../data/gallery";
import { Breadcrumbs, SectionHeader, FilterPill } from "../components/ui";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const results = useMemo(
    () => (category === "All" ? galleryImages : galleryImages.filter((g) => g.category === category)),
    [category]
  );

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(() => setActiveIndex((i) => (i === null ? null : (i + 1) % results.length)), [results.length]);
  const prev = useCallback(() => setActiveIndex((i) => (i === null ? null : (i - 1 + results.length) % results.length)), [results.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, next, prev]);

  const active = activeIndex !== null ? results[activeIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Gallery" }]} />
      <SectionHeader eyebrow="Campus Life" title="Gallery" description="Moments from campus, events, clubs, and fests." />

      <div className="flex flex-wrap gap-2 mb-8">
        <FilterPill active={category === "All"} onClick={() => setCategory("All")}>All</FilterPill>
        {galleryCategories.map((c) => (
          <FilterPill key={c} active={category === c} onClick={() => setCategory(c)}>{c}</FilterPill>
        ))}
      </div>

      <div className="masonry">
        {results.map((g, i) => (
          <button
            key={g.id}
            onClick={() => setActiveIndex(i)}
            className="block w-full rounded-2xl overflow-hidden border border-ink/10 dark:border-white/10 group relative"
          >
            <img src={g.image} alt={g.caption} loading="lazy" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
              <p className="text-white text-xs font-medium text-left">{g.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-navy-950/90" onClick={close} />
          <button onClick={close} aria-label="Close" className="absolute top-5 right-5 text-white/70 hover:text-white z-10">
            <X size={26} />
          </button>
          <button onClick={prev} aria-label="Previous image" className="absolute left-3 sm:left-8 text-white/70 hover:text-white z-10">
            <ChevronLeft size={32} />
          </button>
          <button onClick={next} aria-label="Next image" className="absolute right-3 sm:right-8 text-white/70 hover:text-white z-10">
            <ChevronRight size={32} />
          </button>
          <div className="relative max-w-3xl max-h-[80vh]">
            <img src={active.image} alt={active.caption} className="max-h-[80vh] rounded-2xl object-contain mx-auto" />
            <p className="text-center text-white/80 text-sm mt-3">{active.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
