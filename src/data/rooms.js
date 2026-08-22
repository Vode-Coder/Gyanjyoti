export const timeSlots = [
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 01:00",
  "02:00 - 03:00",
  "03:00 - 04:00",
  "04:00 - 05:00",
];

// Deterministic mock schedule generator so the same room/date always shows the same slots
function scheduleFor(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return timeSlots.map((slot, i) => {
    if (slot.includes("12:00 - 01:00")) return { slot, status: "break" };
    const bucket = (h >> (i * 2)) % 5;
    return { slot, status: bucket === 0 || bucket === 1 ? "scheduled" : "available" };
  });
}

export const rooms = [
  { id: "a101", name: "A101", type: "Lecture Room", building: "Block A", floor: "1st Floor", capacity: 70, facilities: ["Projector", "AC", "Whiteboard"] },
  { id: "a204", name: "A204", type: "Smart Classroom", building: "Block A", floor: "2nd Floor", capacity: 60, facilities: ["Interactive Display", "AC", "Recording Setup"] },
  { id: "b105", name: "B105", type: "Lecture Room", building: "Block B", floor: "1st Floor", capacity: 80, facilities: ["Projector", "Sound System"] },
  { id: "b210", name: "Seminar Hall 1", type: "Seminar Hall", building: "Block B", floor: "2nd Floor", capacity: 150, facilities: ["Stage", "Mic System", "Projector", "AC"] },
  { id: "c302", name: "Cyber Range Lab", type: "Lab", building: "Block C", floor: "3rd Floor", capacity: 40, facilities: ["Isolated Network", "40 Workstations", "AC"] },
  { id: "c310", name: "Seminar Hall 2", type: "Seminar Hall", building: "Block C", floor: "3rd Floor", capacity: 120, facilities: ["Stage", "Mic System", "Projector"] },
  { id: "main-aud", name: "Main Auditorium", type: "Auditorium", building: "Central Block", floor: "Ground Floor", capacity: 600, facilities: ["Stage", "Full AV", "Green Room", "AC"] },
  { id: "conf-1", name: "Conference Room 1", type: "Conference Room", building: "Admin Block", floor: "1st Floor", capacity: 20, facilities: ["Video Conferencing", "Whiteboard", "AC"] },
  { id: "innov-hub", name: "Innovation Hub", type: "Smart Classroom", building: "Block A", floor: "Ground Floor", capacity: 100, facilities: ["Flexible Seating", "Projector", "Whiteboards", "AC"] },
  { id: "d204", name: "Room 204", type: "Lecture Room", building: "Block B", floor: "2nd Floor", capacity: 65, facilities: ["Projector", "AC"] },
];

export function getRoomSchedule(roomId, dateStr) {
  return scheduleFor(roomId + dateStr);
}
