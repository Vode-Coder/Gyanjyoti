export const galleryImages = [
  { id: 1, category: "Campus", caption: "The Central Block at sunrise", image: "https://picsum.photos/seed/gal-1/700/900" },
  { id: 2, category: "Events", caption: "HackKestrel 2025 — closing ceremony", image: "https://picsum.photos/seed/gal-2/700/500" },
  { id: 3, category: "Clubs", caption: "Byte Breakers during CTF finals", image: "https://picsum.photos/seed/gal-3/700/700" },
  { id: 4, category: "Sports", caption: "Kestrel Falcons lifting the zonal cup", image: "https://picsum.photos/seed/gal-4/700/500" },
  { id: 5, category: "Workshops", caption: "Digital forensics hands-on session", image: "https://picsum.photos/seed/gal-5/700/900" },
  { id: 6, category: "Festivals", caption: "Annual cultural fest — main stage", image: "https://picsum.photos/seed/gal-6/700/500" },
  { id: 7, category: "Campus", caption: "Library reading room", image: "https://picsum.photos/seed/gal-7/700/900" },
  { id: 8, category: "Seminars", caption: "AI Innovation Summit panel", image: "https://picsum.photos/seed/gal-8/700/500" },
  { id: 9, category: "Clubs", caption: "RoboVerse robot build night", image: "https://picsum.photos/seed/gal-9/700/700" },
  { id: 10, category: "Events", caption: "Convocation 2025", image: "https://picsum.photos/seed/gal-10/700/900" },
  { id: 11, category: "Sports", caption: "Inter-department athletics meet", image: "https://picsum.photos/seed/gal-11/700/500" },
  { id: 12, category: "Campus", caption: "Innovation Hub, Block A", image: "https://picsum.photos/seed/gal-12/700/700" },
  { id: 13, category: "Festivals", caption: "Open mic night crowd", image: "https://picsum.photos/seed/gal-13/700/500" },
  { id: 14, category: "Workshops", caption: "Embedded systems bootcamp", image: "https://picsum.photos/seed/gal-14/700/900" },
];

export const galleryCategories = [...new Set(galleryImages.map((g) => g.category))];

export const studentLife = {
  cafeteria: "Three campus cafeterias serving multi-cuisine meals, open 7 AM – 10 PM, with dedicated vegan and gluten-free counters.",
  hostel: "Separate boys' and girls' hostels with Wi-Fi, laundry, mess, and 24/7 security — capacity for 3,200 residents.",
  transport: "College bus routes cover 18 points across the city, plus a metro shuttle every 20 minutes during peak hours.",
  wifi: "Campus-wide fibre Wi-Fi at 1 Gbps backbone, VPN access for off-campus library and lab resources.",
  activities: "150+ student-run clubs and societies, a dedicated Innovation Hub, and a student council with elected representatives from every department.",
};
