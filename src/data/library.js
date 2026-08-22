export const libraryResources = [
  { id: 1, title: "Artificial Intelligence: A Modern Approach", author: "Stuart Russell, Peter Norvig", isbn: "978-0134610993", subject: "Computer Science", type: "Book", available: true, copies: 6 },
  { id: 2, title: "The Web Application Hacker's Handbook", author: "Dafydd Stuttard, Marcus Pinto", isbn: "978-1118026472", subject: "Cybersecurity", type: "Book", available: true, copies: 3 },
  { id: 3, title: "Practical Malware Analysis", author: "Michael Sikorski, Andrew Honig", isbn: "978-1593272906", subject: "Cybersecurity", type: "Book", available: false, copies: 0 },
  { id: 4, title: "Computer Networking: A Top-Down Approach", author: "James Kurose, Keith Ross", isbn: "978-0136681557", subject: "Networking", type: "Book", available: true, copies: 4 },
  { id: 5, title: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884", subject: "Software Engineering", type: "Book", available: true, copies: 5 },
  { id: 6, title: "Applied Cryptography", author: "Bruce Schneier", isbn: "978-1119439028", subject: "Cybersecurity", type: "Book", available: true, copies: 2 },
  { id: 7, title: "IEEE Transactions on Neural Networks — Vol. 34", author: "IEEE", isbn: "ISSN 2162-237X", subject: "Machine Learning", type: "Journal", available: true, copies: 1 },
  { id: 8, title: "Structural Analysis", author: "R.C. Hibbeler", isbn: "978-0133942842", subject: "Civil Engineering", type: "Book", available: true, copies: 4 },
  { id: 9, title: "Power System Analysis and Design", author: "J. Duncan Glover", isbn: "978-1305632134", subject: "Electrical Engineering", type: "Book", available: true, copies: 3 },
  { id: 10, title: "Introduction to Robotics: Mechanics and Control", author: "John J. Craig", isbn: "978-0133489798", subject: "Robotics", type: "Book", available: false, copies: 0 },
  { id: 11, title: "Future of AI in Cyber Defense", author: "Journal of Applied Security Research", isbn: "ISSN 1936-1610", subject: "Cybersecurity", type: "Research Paper", available: true, copies: 1 },
  { id: 12, title: "Design Patterns: Elements of Reusable Object-Oriented Software", author: "Gang of Four", isbn: "978-0201633610", subject: "Software Engineering", type: "Book", available: true, copies: 3 },
  { id: 13, title: "Corporate Finance: Theory and Practice", author: "Aswath Damodaran", isbn: "978-1119161762", subject: "Finance", type: "Book", available: true, copies: 4 },
  { id: 14, title: "Digital Forensics with Open Source Tools", author: "Cory Altheide, Harlan Carvey", isbn: "978-1597495868", subject: "Cybersecurity", type: "E-Book", available: true, copies: 99 },
  { id: 15, title: "Thermodynamics: An Engineering Approach", author: "Yunus Cengel", isbn: "978-1259696534", subject: "Mechanical Engineering", type: "Book", available: true, copies: 5 },
  { id: 16, title: "Nmap Network Scanning", author: "Gordon Lyon", isbn: "978-0979958717", subject: "Cybersecurity", type: "E-Book", available: true, copies: 99 },
];

export const libraryResourceTypes = ["Book", "E-Book", "Journal", "Research Paper"];
export const librarySubjects = [...new Set(libraryResources.map((r) => r.subject))];

export const libraryInfo = {
  openingHours: "Mon–Sat: 8:00 AM – 10:00 PM · Sun: 10:00 AM – 4:00 PM",
  readingRoomCapacity: 220,
  rules: [
    "Carry your ID card at all times inside the library.",
    "Maximum 4 books issued per student, 21-day loan period.",
    "Silence is enforced in the Reading Room; group discussion is allowed in the Collaboration Pods.",
    "E-books and research papers are accessible on-campus and via VPN off-campus.",
    "Late returns incur a fine of ₹5/day per book.",
  ],
};
