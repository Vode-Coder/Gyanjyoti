import { useState, useMemo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, ArrowRight } from "lucide-react";
import { globalSearch } from "../utils/search";
import { EmptyState } from "./ui";

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const groups = useMemo(() => globalSearch(query), [query]);
  const flatItems = useMemo(() => groups.flatMap((g) => g.items.map((it) => ({ ...it, type: g.type }))), [groups]);

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, flatItems.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter" && flatItems[activeIndex]) {
        navigate(flatItems[activeIndex].to);
        onClose();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, flatItems, activeIndex, navigate, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center p-3 sm:p-6 sm:pt-24">
      <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl rounded-2xl bg-paper dark:bg-navy-800 border border-ink/10 dark:border-white/10 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-ink/10 dark:border-white/10">
          <Search size={18} className="text-ink-soft dark:text-white/40 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search departments, events, faculty, library, rooms…"
            className="flex-1 bg-transparent outline-none text-sm text-ink dark:text-white placeholder:text-ink-soft/50 dark:placeholder:text-white/30"
            aria-label="Global search"
          />
          <button onClick={onClose} aria-label="Close search" className="text-ink-soft dark:text-white/40 hover:text-ink dark:hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query.trim() && (
            <p className="text-sm text-ink-soft dark:text-white/40 px-3 py-6 text-center">
              Try "cybersecurity", "hackathon", or a faculty name.
            </p>
          )}
          {query.trim() && flatItems.length === 0 && (
            <div className="py-4">
              <EmptyState title="No results" description={`Nothing matched "${query}". Try a different term.`} />
            </div>
          )}
          {groups.map((group) => (
            <div key={group.type} className="mb-2">
              <p className="code-tag text-[11px] uppercase tracking-widest text-ink-soft dark:text-white/40 px-3 pt-3 pb-1">
                {group.type}
              </p>
              {group.items.map((item) => {
                const flatIdx = flatItems.findIndex((f) => f.to === item.to && f.title === item.title);
                const active = flatIdx === activeIndex;
                return (
                  <button
                    key={item.to}
                    onClick={() => {
                      navigate(item.to);
                      onClose();
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-colors ${
                      active ? "bg-kestrel-500/10" : "hover:bg-ink/5 dark:hover:bg-white/5"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-ink dark:text-white truncate">{item.title}</span>
                      {item.subtitle && (
                        <span className="block text-xs text-ink-soft dark:text-white/40 truncate">{item.subtitle}</span>
                      )}
                    </span>
                    <ArrowRight size={14} className="text-ink-soft dark:text-white/30 shrink-0" />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
