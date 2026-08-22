import { CheckCircle2, XCircle, X } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Toaster() {
  const { toasts, dismissToast } = useApp();
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-[200] flex flex-col gap-2 sm:w-96">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 shadow-lg backdrop-blur bg-paper/95 dark:bg-navy-800/95 ${
            t.tone === "error" ? "border-coral-500/40" : "border-teal-500/40"
          }`}
        >
          {t.tone === "error" ? (
            <XCircle size={18} className="text-coral-500 mt-0.5 shrink-0" />
          ) : (
            <CheckCircle2 size={18} className="text-teal-500 mt-0.5 shrink-0" />
          )}
          <p className="text-sm text-ink dark:text-white/85 flex-1">{t.text}</p>
          <button onClick={() => dismissToast(t.id)} aria-label="Dismiss" className="text-ink-soft dark:text-white/40 hover:text-ink dark:hover:text-white">
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
