import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Breadcrumbs, SectionHeader, Field, inputClass } from "../components/ui";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const empty = { name: "", email: "", subject: "", message: "" };

const departmentsContact = [
  { dept: "Admissions Office", email: "admissions@kestrel.edu", phone: "+91 120 456 7891" },
  { dept: "Training & Placement Cell", email: "tnp@kestrel.edu", phone: "+91 120 456 7892" },
  { dept: "Student Affairs", email: "studentaffairs@kestrel.edu", phone: "+91 120 456 7893" },
  { dept: "Hostel Office", email: "hostel@kestrel.edu", phone: "+91 120 456 7894" },
];

export default function Contact() {
  const { addContactMessage, pushToast } = useApp();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email)) e.email = "Enter a valid email.";
    if (!form.message.trim()) e.message = "Please add a message.";
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    addContactMessage({ id: Date.now(), ...form, sentAt: new Date().toISOString() });
    pushToast("Message sent. We'll get back to you soon.");
    setSubmitted(true);
  }

  function reset() {
    setForm(empty);
    setErrors({});
    setSubmitted(false);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <SectionHeader eyebrow="Reach out" title="Contact Us" />

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          {submitted ? (
            <div className="rounded-2xl border border-teal-500/30 bg-teal-500/5 p-8 text-center">
              <CheckCircle2 className="mx-auto text-teal-500 mb-2" size={32} />
              <h3 className="font-display font-semibold text-lg text-ink dark:text-white mb-1">Message sent!</h3>
              <p className="text-sm text-ink-soft dark:text-white/55 mb-4">We typically respond within 1–2 business days.</p>
              <button onClick={reset} className="text-sm font-semibold text-kestrel-600 dark:text-kestrel-400 hover:underline">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-6">
              <div className="grid sm:grid-cols-2 gap-0 sm:gap-3">
                <Field label="Name" required error={errors.name}>
                  <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                </Field>
                <Field label="Email" required error={errors.email}>
                  <input type="email" className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </Field>
              </div>
              <Field label="Subject">
                <input className={inputClass} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="What's this about?" />
              </Field>
              <Field label="Message" required error={errors.message}>
                <textarea rows={5} className={inputClass} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us more…" />
              </Field>
              <button type="submit" className="w-full rounded-xl bg-kestrel-500 text-white font-semibold py-2.5 text-sm hover:bg-kestrel-600 transition-colors">
                Send message
              </button>
            </form>
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-5 space-y-3 text-sm text-ink-soft dark:text-white/60">
            <p className="flex items-start gap-2"><MapPin size={16} className="text-kestrel-500 mt-0.5 shrink-0" /> Sector 62, Tech Corridor, Ghaziabad, UP 201301</p>
            <p className="flex items-center gap-2"><Phone size={16} className="text-kestrel-500 shrink-0" /> +91 120 456 7890</p>
            <p className="flex items-center gap-2"><Mail size={16} className="text-kestrel-500 shrink-0" /> info@kestrel.edu</p>
            <p className="flex items-center gap-2"><Clock size={16} className="text-kestrel-500 shrink-0" /> Mon–Sat, 9 AM – 5 PM</p>
          </div>
          <div className="rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-navy-800 p-5">
            <h3 className="font-display font-semibold text-ink dark:text-white mb-3 text-sm">Department Contacts</h3>
            <ul className="space-y-3">
              {departmentsContact.map((d) => (
                <li key={d.dept} className="text-xs text-ink-soft dark:text-white/55">
                  <p className="font-medium text-ink dark:text-white">{d.dept}</p>
                  <p>{d.email} · {d.phone}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden border border-ink/10 dark:border-white/10 h-40">
            <img src="https://picsum.photos/seed/contact-map/600/300" alt="Campus location" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
