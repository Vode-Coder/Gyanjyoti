export const notices = [
  { id: 1, title: "End-Semester Examination Schedule Released", category: "Examination", date: "2026-08-18", pinned: true, department: "all", description: "The end-semester examination timetable for all branches is now available. Exams begin December 1st, 2026. Check your department noticeboard for hall allocation." },
  { id: 2, title: "Diwali Break: Campus Closed Oct 30 – Nov 3", category: "Holiday", date: "2026-08-15", pinned: true, department: "all", description: "The campus, hostels, and library will remain closed for the Diwali holidays. Hostel students must vacate by 6 PM on Oct 29." },
  { id: 3, title: "Placement Drive: Nimbus Cloud — Registration Open", category: "Placements", date: "2026-08-19", pinned: true, department: "cse", description: "Nimbus Cloud is hiring for SDE-1 roles. Eligible: CSE/IT, CGPA 7.5+. Register on the T&P portal by Aug 28." },
  { id: 4, title: "Digital Forensics Workshop — Seats Filling Fast", category: "Workshop", date: "2026-08-17", pinned: false, department: "cyber", description: "Only 12 seats remain for the Sept 12 hands-on forensics workshop. First-come, first-served." },
  { id: 5, title: "Library Fine Waiver Week", category: "Announcement", date: "2026-08-14", pinned: false, department: "all", description: "Return overdue books between Aug 20–27 with a full fine waiver." },
  { id: 6, title: "Mid-Semester Fee Payment Deadline: Aug 31", category: "Deadline", date: "2026-08-12", pinned: true, department: "all", description: "Mid-semester fees must be cleared by Aug 31 to avoid a late fee. Pay via the student portal." },
  { id: 7, title: "HackKestrel 2026 Registrations Open", category: "Announcement", date: "2026-08-10", pinned: false, department: "cse", description: "Team registrations for the flagship 36-hour hackathon are now open. Max team size: 4." },
  { id: 8, title: "Scholarship Application Window: Merit-cum-Means", category: "Announcement", date: "2026-08-09", pinned: false, department: "all", description: "Applications for the Merit-cum-Means scholarship close Sept 5. Submit via the financial aid office." },
  { id: 9, title: "Sports Trials: Football & Basketball", category: "Announcement", date: "2026-08-08", pinned: false, department: "all", description: "Open trials for the football and basketball teams will be held Aug 25 at the Sports Complex, 4 PM." },
  { id: 10, title: "Guest Lecture: Founders' Circle — Registration Open", category: "Workshop", date: "2026-08-05", pinned: false, department: "mba", description: "Limited seats for the Sept 15 founders' talk. Register via the events page." },
  { id: 11, title: "Hostel Wi-Fi Maintenance: Aug 22, 12 AM – 4 AM", category: "Announcement", date: "2026-08-04", pinned: false, department: "all", description: "Hostel Wi-Fi will be temporarily unavailable during scheduled maintenance." },
  { id: 12, title: "Internal Assessment-2 Marks Uploaded", category: "Examination", date: "2026-08-02", pinned: false, department: "all", description: "IA-2 marks are now visible on the student portal. Discrepancies can be reported until Aug 25." },
];

export const noticeCategories = [...new Set(notices.map((n) => n.category))];
