export const sportsFacilities = [
  { id: 1, name: "Main Football Ground", type: "Outdoor", location: "Sports Complex, Gate 2", equipment: ["Goal posts", "Floodlights", "Scoreboard"], capacity: "2 full teams + subs", availability: "Open 6 AM – 8 PM" },
  { id: 2, name: "Basketball Courts (x2)", type: "Outdoor", location: "Sports Complex", equipment: ["Adjustable hoops", "Floodlights"], capacity: "10 players/court", availability: "Open 6 AM – 9 PM" },
  { id: 3, name: "Indoor Badminton Hall", type: "Indoor", location: "Block D, Ground Floor", equipment: ["4 courts", "Nets", "Rackets on loan"], capacity: "16 players", availability: "Open 6 AM – 10 PM" },
  { id: 4, name: "Table Tennis Arena", type: "Indoor", location: "Student Activity Centre", equipment: ["6 tables", "Paddles", "Scoreboards"], capacity: "12 players", availability: "Open 8 AM – 10 PM" },
  { id: 5, name: "Cricket Nets & Ground", type: "Outdoor", location: "East Field", equipment: ["Bowling machine", "Practice nets"], capacity: "22 players", availability: "Open 6 AM – 7 PM" },
  { id: 6, name: "Gymnasium & Fitness Centre", type: "Indoor", location: "Block D, First Floor", equipment: ["Free weights", "Cardio machines", "Trainer on duty"], capacity: "40 people", availability: "Open 5:30 AM – 9:30 PM" },
  { id: 7, name: "Swimming Pool", type: "Outdoor", location: "Aquatic Centre", equipment: ["8 lanes", "Lifeguard on duty"], capacity: "30 swimmers", availability: "Open 6 AM – 8 PM" },
  { id: 8, name: "Kabaddi & Wrestling Mat", type: "Indoor", location: "Block D, Ground Floor", equipment: ["Regulation mats"], capacity: "20 players", availability: "Open 6 AM – 8 PM" },
];

export const sportsTeams = [
  { id: 1, name: "Kestrel Falcons", sport: "Football", coach: "Coach Devraj Singh", players: 22, achievements: ["Zonal Champions 2025"] },
  { id: 2, name: "Kestrel Smashers", sport: "Badminton", coach: "Coach Anita Rathore", players: 14, achievements: ["State Runners-up 2024"] },
  { id: 3, name: "Kestrel Strikers", sport: "Basketball", coach: "Coach Vivek Oberoi", players: 12, achievements: [] },
  { id: 4, name: "Kestrel Warriors", sport: "Cricket", coach: "Coach Ramesh Yadav", players: 18, achievements: ["Inter-College Cup 2025"] },
];

export const coaches = [
  { id: 1, name: "Devraj Singh", sport: "Football", experience: "14 years", image: "https://picsum.photos/seed/coach-1/300/300" },
  { id: 2, name: "Anita Rathore", sport: "Badminton", experience: "10 years", image: "https://picsum.photos/seed/coach-2/300/300" },
  { id: 3, name: "Vivek Oberoi", sport: "Basketball", experience: "8 years", image: "https://picsum.photos/seed/coach-3/300/300" },
  { id: 4, name: "Ramesh Yadav", sport: "Cricket", experience: "16 years", image: "https://picsum.photos/seed/coach-4/300/300" },
];

export const matches = [
  { id: 1, sport: "Football", teams: "Kestrel Falcons vs Ridgeview Institute", date: "2026-09-14", venue: "Main Football Ground", status: "upcoming" },
  { id: 2, sport: "Basketball", teams: "Kestrel Strikers vs Meridian College", date: "2026-09-21", venue: "Basketball Courts", status: "upcoming" },
  { id: 3, sport: "Football", teams: "Kestrel Falcons vs Summit Polytechnic", date: "2026-08-10", venue: "Main Football Ground", status: "completed", result: "Won 3–1" },
  { id: 4, sport: "Badminton", teams: "Kestrel Smashers vs Ashford College", date: "2026-08-02", venue: "Indoor Badminton Hall", status: "completed", result: "Won 4–1" },
];

export const players = [
  { id: 1, name: "Arjun Mehta", sport: "Football", position: "Striker", stats: "18 goals this season", achievements: ["Top Scorer — Zonal League"], image: "https://picsum.photos/seed/player-1/300/300" },
  { id: 2, name: "Simran Kaur", sport: "Badminton", position: "Singles", stats: "22–3 win record", achievements: ["State Runner-up"], image: "https://picsum.photos/seed/player-2/300/300" },
  { id: 3, name: "Rohit Desai", sport: "Basketball", position: "Point Guard", stats: "14.2 pts/game avg", achievements: [], image: "https://picsum.photos/seed/player-3/300/300" },
  { id: 4, name: "Neha Pillai", sport: "Cricket", position: "All-rounder", stats: "312 runs, 11 wickets", achievements: ["Player of the Tournament"], image: "https://picsum.photos/seed/player-4/300/300" },
];

export const leaderboard = [
  { rank: 1, team: "Kestrel Warriors", sport: "Cricket", wins: 9, losses: 1, points: 27 },
  { rank: 2, team: "Kestrel Falcons", sport: "Football", wins: 8, losses: 2, points: 24 },
  { rank: 3, team: "Kestrel Smashers", sport: "Badminton", wins: 7, losses: 2, points: 21 },
  { rank: 4, team: "Kestrel Strikers", sport: "Basketball", wins: 5, losses: 4, points: 15 },
];
