import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.routes';
import departmentRoutes from './routes/departments.routes';
import facultyRoutes from './routes/faculty.routes';
import clubRoutes from './routes/clubs.routes';
import eventRoutes from './routes/events.routes';
import roomRoutes from './routes/rooms.routes';
import libraryRoutes from './routes/library.routes';
import noticeRoutes from './routes/notices.routes';
import achievementRoutes from './routes/achievements.routes';
import alumniRoutes from './routes/alumni.routes';
import galleryRoutes from './routes/gallery.routes';
import placementRoutes from './routes/placements.routes';
import contactRoutes from './routes/contact.routes';
import searchRoutes from './routes/search.routes';
import adminRoutes from './routes/admin.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middlewares
app.use(helmet({ contentSecurityPolicy: false }));
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Rate Limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
  max: 30, // 30 requests per IP per window
  message: { error: 'Too many authentication attempts, please try again later.' },
});

app.use('/api/v1/auth/login', authLimiter);
app.use('/api/v1/auth/register', authLimiter);

// API Version 1 Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/departments', departmentRoutes);
app.use('/api/v1/faculty', facultyRoutes);
app.use('/api/v1/clubs', clubRoutes);
app.use('/api/v1/events', eventRoutes);
app.use('/api/v1/rooms', roomRoutes);
app.use('/api/v1/library', libraryRoutes);
app.use('/api/v1/notices', noticeRoutes);
app.use('/api/v1/achievements', achievementRoutes);
app.use('/api/v1/alumni', alumniRoutes);
app.use('/api/v1/gallery', galleryRoutes);
app.use('/api/v1/placements', placementRoutes);
app.use('/api/v1/contact', contactRoutes);
app.use('/api/v1/search', searchRoutes);
app.use('/api/v1/admin', adminRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Central Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ error: 'An internal server error occurred' });
});

app.listen(PORT, () => {
  console.log(`🚀 Kestrel Institute Backend API running on port ${PORT}`);
  console.log(`📍 Endpoint base: http://localhost:${PORT}/api/v1`);
});
