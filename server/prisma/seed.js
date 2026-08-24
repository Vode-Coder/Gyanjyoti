"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Seeding Kestrel Institute database...');
    // Clean existing tables
    await prisma.session.deleteMany();
    await prisma.auditLog.deleteMany();
    await prisma.placementApplication.deleteMany();
    await prisma.placementDrive.deleteMany();
    await prisma.recruiter.deleteMany();
    await prisma.galleryMedia.deleteMany();
    await prisma.alumni.deleteMany();
    await prisma.notice.deleteMany();
    await prisma.achievement.deleteMany();
    await prisma.bookLoan.deleteMany();
    await prisma.libraryBook.deleteMany();
    await prisma.roomBooking.deleteMany();
    await prisma.room.deleteMany();
    await prisma.eventRegistration.deleteMany();
    await prisma.event.deleteMany();
    await prisma.clubApplication.deleteMany();
    await prisma.club.deleteMany();
    await prisma.laboratory.deleteMany();
    await prisma.faculty.deleteMany();
    await prisma.department.deleteMany();
    await prisma.user.deleteMany();
    // Create Users with Hashed Passwords
    const adminPassword = await bcryptjs_1.default.hash('admin123', 10);
    const coordPassword = await bcryptjs_1.default.hash('coord123', 10);
    const facultyPassword = await bcryptjs_1.default.hash('faculty123', 10);
    const studentPassword = await bcryptjs_1.default.hash('student123', 10);
    const admin = await prisma.user.create({
        data: {
            email: 'admin@kestrel.edu',
            passwordHash: adminPassword,
            name: 'System Admin',
            role: 'ADMIN',
            avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        },
    });
    const coordinator = await prisma.user.create({
        data: {
            email: 'coordinator@kestrel.edu',
            passwordHash: coordPassword,
            name: 'Rohan Sharma',
            role: 'CLUB_COORDINATOR',
            branch: 'Computer Science',
            year: 'Year 4',
            avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        },
    });
    const facultyUser = await prisma.user.create({
        data: {
            email: 'faculty@kestrel.edu',
            passwordHash: facultyPassword,
            name: 'Dr. Ananya Rao',
            role: 'FACULTY',
            branch: 'Computer Science',
            avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
        },
    });
    const student = await prisma.user.create({
        data: {
            email: 'student@kestrel.edu',
            passwordHash: studentPassword,
            name: 'Aarav Patel',
            role: 'STUDENT',
            branch: 'Computer Science',
            year: 'Year 3',
            avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        },
    });
    console.log('Created core seed users');
    // Departments
    const deptCse = await prisma.department.create({
        data: {
            id: 'cse',
            code: 'CSE',
            name: 'Computer Science & Engineering',
            description: 'Software systems, algorithms, and artificial intelligence, with a strong applied-security track running through every year.',
            imageUrl: 'https://picsum.photos/seed/dept-cse/800/500',
        },
    });
    const deptIt = await prisma.department.create({
        data: {
            id: 'it',
            code: 'IT',
            name: 'Information Technology',
            description: 'Network engineering, systems administration, and enterprise application development for real-world infrastructure.',
            imageUrl: 'https://picsum.photos/seed/dept-it/800/500',
        },
    });
    const deptCys = await prisma.department.create({
        data: {
            id: 'cyber',
            code: 'CYS',
            name: 'Cybersecurity & Digital Forensics',
            description: 'Offensive and defensive security — penetration testing, SOC operations, malware analysis, and forensics.',
            imageUrl: 'https://picsum.photos/seed/dept-cys/800/500',
        },
    });
    const deptEce = await prisma.department.create({
        data: {
            id: 'ece',
            code: 'ECE',
            name: 'Electronics & Communication Engineering',
            description: 'Embedded systems, VLSI design, and communication networks, from silicon to signal.',
            imageUrl: 'https://picsum.photos/seed/dept-ece/800/500',
        },
    });
    const deptMech = await prisma.department.create({
        data: {
            id: 'mech',
            code: 'ME',
            name: 'Mechanical Engineering',
            description: 'Thermodynamics, robotics, manufacturing, and design engineering.',
            imageUrl: 'https://picsum.photos/seed/dept-me/800/500',
        },
    });
    // Faculty Profiles
    await prisma.faculty.createMany({
        data: [
            {
                id: 'fac-1',
                name: 'Dr. Ananya Rao',
                designation: 'Professor & HOD',
                departmentId: deptCse.id,
                qualification: 'Ph.D. in Artificial Intelligence, IISc Bangalore',
                email: 'ananya.rao@kestrel.edu',
                expertise: JSON.stringify(['Machine Learning', 'Algorithmic Optimization', 'Neural Architecture']),
                publications: 34,
                imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
                userId: facultyUser.id,
            },
            {
                id: 'fac-2',
                name: 'Dr. Fiza Ahmed',
                designation: 'Associate Professor',
                departmentId: deptCys.id,
                qualification: 'Ph.D. in Cryptography & Network Security, IIT Delhi',
                email: 'fiza.ahmed@kestrel.edu',
                expertise: JSON.stringify(['Vulnerability Research', 'Zero-Knowledge Proofs', 'Penetration Testing']),
                publications: 21,
                imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
            },
            {
                id: 'fac-3',
                name: 'Prof. Vikram Samant',
                designation: 'Assistant Professor',
                departmentId: deptIt.id,
                qualification: 'M.Tech in Cloud Computing, BITS Pilani',
                email: 'vikram.samant@kestrel.edu',
                expertise: JSON.stringify(['DevOps', 'Distributed Databases', 'Microservice Architectures']),
                publications: 12,
                imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
            },
        ],
    });
    // Laboratories
    await prisma.laboratory.createMany({
        data: [
            {
                id: 'lab-1',
                departmentId: deptCse.id,
                name: 'AI & Machine Learning Innovation Hub',
                description: 'High-performance GPU clusters for training deep learning models, natural language processing, and computer vision.',
                equipment: JSON.stringify(['8x NVIDIA A100 Tensor Core GPUs', 'High-speed 100GbE SAN Storage', '40 High-End Workstations']),
                capacity: 45,
                imageUrl: 'https://picsum.photos/seed/lab-ai/800/500',
            },
            {
                id: 'lab-2',
                departmentId: deptCys.id,
                name: 'Live-Fire Cyber Range',
                description: 'Isolated network sandbox for ethical hacking simulations, red team vs blue team exercises, and malware analysis.',
                equipment: JSON.stringify(['Air-gapped Server Cluster', 'Hardware Network Taps', 'Hardware Hacking Workbenches']),
                capacity: 30,
                imageUrl: 'https://picsum.photos/seed/lab-cyber/800/500',
            },
        ],
    });
    // Clubs
    const clubHack = await prisma.club.create({
        data: {
            id: 'kestrel-hackers',
            name: 'Kestrel Offensive Security Club',
            category: 'Cybersecurity',
            description: 'Student-led CTF team participating in national and global ethical hacking contests. Weekly sessions on web security, binary exploitation, and reverse engineering.',
            imageUrl: 'https://picsum.photos/seed/club-sec/800/500',
            coordinatorId: coordinator.id,
        },
    });
    const clubDev = await prisma.club.create({
        data: {
            id: 'open-source-labs',
            name: 'Open Source Guild',
            category: 'Software Engineering',
            description: 'Building real software for the community. We maintain open-source projects, hold hackathons, and sponsor Google Summer of Code mentees.',
            imageUrl: 'https://picsum.photos/seed/club-oss/800/500',
        },
    });
    // Events
    const event1 = await prisma.event.create({
        data: {
            id: 'evt-kestrel-ctf-2026',
            title: 'Kestrel Capture The Flag 2026',
            category: 'Cybersecurity',
            departmentId: deptCys.id,
            date: '2026-09-15',
            time: '10:00 AM - 6:00 PM',
            venue: 'Main Auditorium & Cyber Range Lab',
            organizer: 'Kestrel Offensive Security Club',
            description: 'Annual 8-hour jeopardy-style CTF covering Web Security, Reverse Engineering, Cryptography, and Digital Forensics. Prizes worth ₹1,50,000.',
            capacity: 200,
            imageUrl: 'https://picsum.photos/seed/ctf2026/800/500',
        },
    });
    const event2 = await prisma.event.create({
        data: {
            id: 'evt-ai-symposium',
            title: 'National AI & Cloud Summit',
            category: 'Technology',
            departmentId: deptCse.id,
            date: '2026-10-02',
            time: '09:30 AM - 04:30 PM',
            venue: 'CV Raman Convention Hall',
            organizer: 'Department of Computer Science',
            description: 'Keynotes from AI researchers and enterprise architects on building scalable LLM solutions and cloud governance.',
            capacity: 350,
            imageUrl: 'https://picsum.photos/seed/aisummit/800/500',
        },
    });
    // Seed Event Registrations
    await prisma.eventRegistration.create({
        data: {
            eventId: event1.id,
            userId: student.id,
            name: 'Aarav Patel',
            email: 'student@kestrel.edu',
            branch: 'Computer Science',
            year: 'Year 3',
            phone: '+91 9876543210',
        },
    });
    // Rooms
    await prisma.room.createMany({
        data: [
            {
                id: 'lh-101',
                name: 'Lecture Hall 101 (Turing Hall)',
                type: 'Lecture Hall',
                building: 'Main Academic Block A',
                floor: 'Ground Floor',
                capacity: 120,
                facilities: JSON.stringify(['Dual HD Projectors', 'Surround Audio System', 'Air Conditioned', 'Tiered Seating']),
            },
            {
                id: 'sem-202',
                name: 'Seminar Hall 202 (Ramanujan Room)',
                type: 'Seminar Room',
                building: 'Science & Tech Block B',
                floor: '2nd Floor',
                capacity: 60,
                facilities: JSON.stringify(['Interactive Smart Board', 'Video Conferencing Suite', 'High Speed Wi-Fi']),
            },
        ],
    });
    // Library Catalog
    await prisma.libraryBook.createMany({
        data: [
            {
                id: 'book-1',
                title: 'Designing Data-Intensive Applications',
                author: 'Martin Kleppmann',
                isbn: '978-1449373320',
                subject: 'Computer Science',
                type: 'Book',
                totalCopies: 12,
                availableCopies: 8,
                coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400',
            },
            {
                id: 'book-2',
                title: 'The Art of Software Security Assessment',
                author: 'Mark Dowd, John McDonald, Justin Schuh',
                isbn: '978-0321444424',
                subject: 'Cybersecurity',
                type: 'Book',
                totalCopies: 6,
                availableCopies: 4,
                coverUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400',
            },
        ],
    });
    // Notices
    await prisma.notice.createMany({
        data: [
            {
                id: 'not-1',
                title: 'Mid-Semester Examination Schedule — Autumn 2026',
                category: 'Academic',
                date: '2026-08-20',
                pinned: true,
                departmentId: deptCse.id,
                body: 'The Mid-Semester exams for B.Tech years 2, 3, and 4 will commence from September 22, 2026. Detailed room seating will be posted on the portal by Sept 15.',
            },
            {
                id: 'not-2',
                title: 'Campus Hackathon & Cyber Defense Challenge Registration Open',
                category: 'Event',
                date: '2026-08-22',
                pinned: false,
                departmentId: deptCys.id,
                body: 'Registrations for Kestrel CTF 2026 are officially open. Students from all branches are invited to register teams of up to 4 members.',
            },
        ],
    });
    // Achievements
    await prisma.achievement.createMany({
        data: [
            {
                id: 'ach-1',
                title: '1st Place — National Inter-College Cyber Defense Competition',
                studentName: 'Kestrel Security Team (Lead: Rohan Sharma)',
                category: 'Cybersecurity',
                date: '2026-05-18',
                description: 'Defended a simulated enterprise bank network against 6 hours of continuous live red-team attacks.',
                rank: '1st Rank National',
                imageUrl: 'https://picsum.photos/seed/achieve-ctf/800/500',
            },
        ],
    });
    // Alumni
    await prisma.alumni.createMany({
        data: [
            {
                id: 'alum-1',
                name: 'Neha Kapoor',
                gradYear: 2022,
                departmentId: deptCse.id,
                company: 'Google',
                role: 'Senior Staff Security Engineer',
                testimonial: 'The hands-on lab infrastructure and zero-nonsense technical rigour at Kestrel gave me a massive headstart in high-scale infrastructure defense.',
                imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
            },
        ],
    });
    // Recruiters & Placement Drives
    const recruiter = await prisma.recruiter.create({
        data: {
            id: 'rec-google',
            name: 'Google India',
            logoUrl: 'https://picsum.photos/seed/google-logo/300/300',
        },
    });
    await prisma.placementDrive.create({
        data: {
            id: 'drive-google-swe-2026',
            recruiterId: recruiter.id,
            role: 'Software Development Engineer I (Security & Infrastructure)',
            eligibility: 'B.Tech CSE / IT / CYS with CGPA >= 8.0',
            duration: 'Full-time',
            deadline: '2026-09-30',
        },
    });
    console.log('Database seeding completed successfully!');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
