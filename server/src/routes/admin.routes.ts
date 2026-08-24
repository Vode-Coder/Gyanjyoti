import { Router } from 'express';
import {
  getAdminStats,
  getUsers,
  updateUserRole,
  getClubApplications,
  updateClubApplicationStatus,
  getContactMessages,
  updateContactMessageStatus,
  getAuditLogs,
  createNotice,
  deleteNotice,
  createEvent,
  deleteEvent,
} from '../controllers/admin.controller';
import { authenticateToken, requireRole } from '../middleware/auth';

const router = Router();

// Protect all admin routes
router.use(authenticateToken);
router.use(requireRole('ADMIN', 'CLUB_COORDINATOR'));

router.get('/stats', getAdminStats);
router.get('/users', getUsers);
router.patch('/users/:id/role', requireRole('ADMIN'), updateUserRole);

router.get('/club-applications', getClubApplications);
router.patch('/club-applications/:id/status', updateClubApplicationStatus);

router.get('/contact-messages', getContactMessages);
router.patch('/contact-messages/:id/status', updateContactMessageStatus);

router.get('/audit-logs', requireRole('ADMIN'), getAuditLogs);

router.post('/notices', createNotice);
router.delete('/notices/:id', deleteNotice);

router.post('/events', createEvent);
router.delete('/events/:id', deleteEvent);

export default router;
