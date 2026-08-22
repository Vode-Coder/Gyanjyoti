import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { branches } from "../data/departments";
import { Field, inputClass } from "./ui";

const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const empty = { name: "", branch: "", year: "", email: "", skills: "", reason: "" };

export default function JoinClubForm({ club }) {
  const { addClubApplication, pushToast } = useApp();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Your name is required.";
    if (!form.branch) e.branch = "Select your branch.";
    if (!form.year) e.year = "Select your year.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.reason.trim()) e.reason = "Tell us briefly why you want to join.";
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    addClubApplication({
      id: Date.now(),
      clubId: club.id,
      clubName: club.name,
      ...form,
      submittedAt: new Date().toISOString(),
    });
    pushToast(`Application to ${club.name} submitted.`);
    setSubmitted(true);
  }

  function reset() {
    setForm(empty);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-teal-500/30 bg-teal-500/5 p-6 text-center">
        <CheckCircle2 className="mx-auto text-teal-500 mb-2" size={30} />
        <h3 className="font-display font-semibold text-ink dark:text-white mb-1">You're on the list!</h3>
        <p className="text-sm text-ink-soft dark:text-white/55 mb-4">
          Your application to {club.name} has been recorded. The coordinator will reach out on {form.email}.
        </p>
        <button
          onClick={reset}
          className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400 hover:underline"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field label="Student Name" required error={errors.name}>
        <input
          className={inputClass}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Full name"
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Branch" required error={errors.branch}>
          <select className={inputClass} value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })}>
            <option value="">Select</option>
            {branches.map((b) => (
              <option key={b.id} value={b.code}>{b.code}</option>
            ))}
          </select>
        </Field>
        <Field label="Year" required error={errors.year}>
          <select className={inputClass} value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}>
            <option value="">Select</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Email" required error={errors.email}>
        <input
          type="email"
          className={inputClass}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@kestrel.edu"
        />
      </Field>
      <Field label="Skills (optional)">
        <input
          className={inputClass}
          value={form.skills}
          onChange={(e) => setForm({ ...form, skills: e.target.value })}
          placeholder="e.g. Python, video editing, public speaking"
        />
      </Field>
      <Field label="Reason for joining" required error={errors.reason}>
        <textarea
          rows={3}
          className={inputClass}
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
          placeholder="What draws you to this club?"
        />
      </Field>
      <div className="flex gap-3 mt-2">
        <button type="submit" className="flex-1 rounded-xl bg-kestrel-500 text-white font-semibold py-2.5 text-sm hover:bg-kestrel-600 transition-colors">
          Submit application
        </button>
        <button type="button" onClick={reset} className="rounded-xl border border-ink/15 dark:border-white/15 text-ink-soft dark:text-white/60 px-4 text-sm">
          Reset
        </button>
      </div>
    </form>
  );
}
