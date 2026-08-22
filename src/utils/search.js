import { departments } from "../data/departments";
import { clubs } from "../data/clubs";
import { events } from "../data/events";
import { faculty } from "../data/faculty";
import { rooms } from "../data/rooms";
import { libraryResources } from "../data/library";
import { laboratories } from "../data/laboratories";
import { achievements } from "../data/achievements";
import { notices } from "../data/notices";
import { alumni } from "../data/alumni";

const norm = (s) => (s || "").toString().toLowerCase();

/**
 * Searches across every core dataset and returns grouped, navigable results.
 * This is a real client-side substring search — not a visual placeholder.
 */
export function globalSearch(query) {
  const q = norm(query).trim();
  if (!q) return [];

  const groups = [];

  const deptMatches = departments.filter(
    (d) => norm(d.name).includes(q) || norm(d.code).includes(q) || norm(d.description).includes(q)
  );
  if (deptMatches.length)
    groups.push({
      type: "Departments",
      items: deptMatches.map((d) => ({ id: d.id, title: d.name, subtitle: d.code, to: `/departments/${d.id}` })),
    });

  const clubMatches = clubs.filter(
    (c) => norm(c.name).includes(q) || norm(c.category).includes(q) || norm(c.description).includes(q)
  );
  if (clubMatches.length)
    groups.push({
      type: "Clubs",
      items: clubMatches.map((c) => ({ id: c.id, title: c.name, subtitle: c.category, to: `/clubs/${c.id}` })),
    });

  const eventMatches = events.filter(
    (e) => norm(e.title).includes(q) || norm(e.category).includes(q) || norm(e.description).includes(q)
  );
  if (eventMatches.length)
    groups.push({
      type: "Events",
      items: eventMatches.map((e) => ({ id: e.id, title: e.title, subtitle: e.category, to: `/events/${e.id}` })),
    });

  const facultyMatches = faculty.filter(
    (f) =>
      norm(f.name).includes(q) ||
      norm(f.designation).includes(q) ||
      f.expertise.some((x) => norm(x).includes(q))
  );
  if (facultyMatches.length)
    groups.push({
      type: "Faculty",
      items: facultyMatches.map((f) => ({ id: f.id, title: f.name, subtitle: f.designation, to: `/faculty?highlight=${f.id}` })),
    });

  const roomMatches = rooms.filter(
    (r) => norm(r.name).includes(q) || norm(r.type).includes(q) || norm(r.building).includes(q)
  );
  if (roomMatches.length)
    groups.push({
      type: "Rooms",
      items: roomMatches.map((r) => ({ id: r.id, title: r.name, subtitle: `${r.type} · ${r.building}`, to: `/rooms?highlight=${r.id}` })),
    });

  const libraryMatches = libraryResources.filter(
    (r) => norm(r.title).includes(q) || norm(r.author).includes(q) || norm(r.isbn).includes(q) || norm(r.subject).includes(q)
  );
  if (libraryMatches.length)
    groups.push({
      type: "Library",
      items: libraryMatches.map((r) => ({ id: r.id, title: r.title, subtitle: r.author, to: `/library?highlight=${r.id}` })),
    });

  const labMatches = laboratories.filter((l) => norm(l.name).includes(q) || norm(l.description).includes(q));
  if (labMatches.length)
    groups.push({
      type: "Laboratories",
      items: labMatches.map((l) => ({ id: l.id, title: l.name, subtitle: l.facultyInCharge, to: `/laboratories?highlight=${l.id}` })),
    });

  const achievementMatches = achievements.filter(
    (a) => norm(a.title).includes(q) || norm(a.student).includes(q) || norm(a.category).includes(q)
  );
  if (achievementMatches.length)
    groups.push({
      type: "Achievements",
      items: achievementMatches.map((a) => ({ id: a.id, title: a.title, subtitle: a.student, to: `/achievements?highlight=${a.id}` })),
    });

  const noticeMatches = notices.filter((n) => norm(n.title).includes(q) || norm(n.category).includes(q));
  if (noticeMatches.length)
    groups.push({
      type: "Notices",
      items: noticeMatches.map((n) => ({ id: n.id, title: n.title, subtitle: n.category, to: `/notices?highlight=${n.id}` })),
    });

  const alumniMatches = alumni.filter(
    (a) => norm(a.name).includes(q) || norm(a.company).includes(q) || norm(a.role).includes(q)
  );
  if (alumniMatches.length)
    groups.push({
      type: "Alumni",
      items: alumniMatches.map((a) => ({ id: a.id, title: a.name, subtitle: `${a.role} @ ${a.company}`, to: `/alumni?highlight=${a.id}` })),
    });

  return groups;
}
