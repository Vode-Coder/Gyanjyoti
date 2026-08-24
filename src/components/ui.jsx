import { Link } from "react-router-dom";
import { ChevronRight, Inbox, Loader2, X } from "lucide-react";

export function SectionHeader({ eyebrow, title, description, action, badge }) {
  const displayEyebrow = eyebrow || badge;
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        {displayEyebrow && (
          <p className="code-tag text-xs uppercase tracking-widest text-kestrel-600 dark:text-kestrel-400 mb-2">
            {displayEyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink dark:text-white">{title}</h2>
        {description && (
          <p className="mt-2 text-ink-soft dark:text-white/60 max-w-2xl">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export const PageHeader = SectionHeader;

export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-ink/10 dark:border-white/10 bg-paper dark:bg-navy-800 shadow-lg ${className}`}>
      {children}
    </div>
  );
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 text-sm text-ink-soft dark:text-white/50 mb-6">
      <Link to="/" className="hover:text-kestrel-600 dark:hover:text-kestrel-400">Home</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronRight size={14} />
          {item.to ? (
            <Link to={item.to} className="hover:text-kestrel-600 dark:hover:text-kestrel-400">{item.label}</Link>
          ) : (
            <span className="text-ink dark:text-white/80">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function EmptyState({ title = "Nothing here yet", description = "Try adjusting your filters or search.", icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4 rounded-2xl border border-dashed border-ink/15 dark:border-white/15">
      <Icon className="text-ink-soft dark:text-white/40 mb-3" size={32} />
      <p className="font-display text-lg text-ink dark:text-white">{title}</p>
      <p className="text-sm text-ink-soft dark:text-white/50 mt-1 max-w-sm">{description}</p>
    </div>
  );
}

export function LoadingState({ label = "Loading" }) {
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-ink-soft dark:text-white/50">
      <Loader2 className="animate-spin" size={18} />
      <span className="text-sm">{label}…</span>
    </div>
  );
}

export function Badge({ children, tone = "kestrel" }) {
  const tones = {
    kestrel: "bg-kestrel-50 text-kestrel-700 dark:bg-kestrel-500/15 dark:text-kestrel-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    indigo: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    teal: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    coral: "bg-coral-500/10 text-coral-500",
    ink: "bg-ink/5 text-ink-soft dark:bg-white/10 dark:text-white/60",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${tones[tone] || tones.kestrel}`}>
      {children}
    </span>
  );
}

export function Modal({ open, onClose, title, children, wide = false }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`relative w-full ${wide ? "max-w-3xl" : "max-w-md"} max-h-[88vh] overflow-y-auto rounded-2xl bg-paper dark:bg-navy-800 border border-ink/10 dark:border-white/10 shadow-2xl mt-8 sm:mt-0`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-ink/10 dark:border-white/10 sticky top-0 bg-paper dark:bg-navy-800">
          <h3 className="font-display text-lg font-semibold text-ink dark:text-white">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-full hover:bg-ink/5 dark:hover:bg-white/10 text-ink-soft dark:text-white/60"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function FilterPill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors whitespace-nowrap ${
        active
          ? "bg-ink text-paper border-ink dark:bg-white dark:text-navy-950 dark:border-white"
          : "border-ink/15 text-ink-soft hover:border-ink/40 dark:border-white/15 dark:text-white/60 dark:hover:border-white/40"
      }`}
    >
      {children}
    </button>
  );
}

export function Field({ label, error, children, required }) {
  return (
    <label className="block mb-4">
      <span className="block text-sm font-medium text-ink dark:text-white/80 mb-1.5">
        {label} {required && <span className="text-coral-500">*</span>}
      </span>
      {children}
      {error && <span className="block text-xs text-coral-500 mt-1">{error}</span>}
    </label>
  );
}

export const inputClass =
  "w-full rounded-xl border border-ink/15 dark:border-white/15 bg-white dark:bg-navy-700 px-3.5 py-2.5 text-sm text-ink dark:text-white placeholder:text-ink-soft/50 dark:placeholder:text-white/30 focus:border-kestrel-500 outline-none transition-colors";
