import { GraduationCap, RotateCcw } from "lucide-react";
import { useApp } from "../context/AppContext";
import { branches } from "../data/departments";
import { Modal } from "./ui";

const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

export default function PersonalizationPanel({ open, onClose }) {
  const { personalization, setBranchYear, resetPersonalization, pushToast } = useApp();
  const { branch, year } = personalization;

  function choose(nextBranch, nextYear) {
    setBranchYear(nextBranch, nextYear);
  }

  function save() {
    if (!branch || !year) {
      pushToast("Pick both a branch and a year to personalize your feed.", "error");
      return;
    }
    pushToast("Your feed is personalized. You can change this anytime.");
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Personalize your Kestrel" wide>
      <div className="flex items-center gap-2 text-sm text-ink-soft dark:text-white/50 mb-5">
        <GraduationCap size={16} />
        We'll prioritize events, notices, seminars, clubs, and library picks for your branch and year.
      </div>

      <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40 mb-2">Branch</p>
      <div className="flex flex-wrap gap-2 mb-5">
        {branches.map((b) => (
          <button
            key={b.id}
            onClick={() => choose(b.id, year)}
            className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors ${
              branch === b.id
                ? "bg-kestrel-500 text-white border-kestrel-500"
                : "border-ink/15 dark:border-white/15 text-ink-soft dark:text-white/60 hover:border-kestrel-400"
            }`}
          >
            {b.code} — {b.name}
          </button>
        ))}
      </div>

      <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40 mb-2">Year</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {YEARS.map((y) => (
          <button
            key={y}
            onClick={() => choose(branch, y)}
            className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors ${
              year === y
                ? "bg-amber-500 text-navy-950 border-amber-500"
                : "border-ink/15 dark:border-white/15 text-ink-soft dark:text-white/60 hover:border-amber-400"
            }`}
          >
            {y}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={save}
          className="flex-1 rounded-xl bg-ink dark:bg-white text-paper dark:text-navy-950 font-semibold py-2.5 text-sm hover:opacity-90 transition-opacity"
        >
          Save preferences
        </button>
        <button
          onClick={() => {
            resetPersonalization();
            pushToast("Personalization reset.");
          }}
          className="flex items-center gap-1.5 rounded-xl border border-ink/15 dark:border-white/15 text-ink-soft dark:text-white/60 px-3.5 py-2.5 text-sm hover:border-coral-400 hover:text-coral-500 transition-colors"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </Modal>
  );
}
