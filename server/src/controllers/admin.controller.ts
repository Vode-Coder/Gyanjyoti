import { Response } from 'express';
import { prisma } from '../prisma';
import { AuthRequest } from '../middleware/auth';
import { logAudit } from '../middleware/audit';

export const getAdminStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [
      usersCount,
      eventsCount,
      eventRegsCount,
      clubsCount,
      pendingClubAppsCount,
      noticesCount,
      roomBookingsCount,
      booksCount,
      unreadMessagesCount,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.event.count(),
      prisma.eventRegistration.count(),
      prisma.club.count(),
      prisma.clubApplication.count({ where: { status: 'PENDING' } }),
      prisma.notice.count(),
      prisma.roomBooking.count({ where: { status: 'CONFIRMED' } }),
      prisma.libraryBook.count(),
      prisma.contactMessage.count({ where: { status: 'UNREAD' } }),
    ]);

    res.json({
      usersCount,
      eventsCount,
      eventRegsCount,
      clubsCount,
      pendingClubAppsCount,
      noticesCount,
      roomBookingsCount,
      booksCount,
      unreadMessagesCount,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch admin dashboard stats' });
  }
};

export const getUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        branch: true,
        year: true,
        avatarUrl: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const updateUserRole = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { role } = req.body;

    const roleStr = String(role);
    if (!['STUDENT', 'FACULTY', 'CLUB_COORDINATOR', 'ADMIN'].includes(roleStr)) {
      res.status(400).json({ error: 'Invalid role specified' });
      return;
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { role: roleStr },
      select: { id: true, email: true, name: true, role: true },
    });

    await logAudit(req.user?.id || null, 'USER_ROLE_UPDATED', 'User', id, { newRole: roleStr });

    res.json({ message: 'User role updated', user: updatedUser });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user role' });
  }
};

export const getClubApplications = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status } = req.query;
    const where: any = {};
    if (status) where.status = String(status);

    const apps = await prisma.clubApplication.findMany({
      where,
      include: { club: { select: { id: true, name: true, category: true } } },
      orderBy: { createdAt: 'desc' },
    });

    res.json(apps);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch club applications' });
  }
};

export const updateClubApplicationStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { status } = req.body;

    const statusStr = String(status);
    if (!['PENDING', 'APPROVED', 'REJECTED'].includes(statusStr)) {
      res.status(400).json({ error: 'Status must be PENDING, APPROVED, or REJECTED' });
      return;
    }

    const app = await prisma.clubApplication.update({
      where: { id },
      data: { status: statusStr },
    });

    await logAudit(req.user?.id || null, 'CLUB_APP_STATUS_UPDATED', 'ClubApplication', id, { status: statusStr });

    res.json({ message: `Application ${statusStr.toLowerCase()}`, application: app });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update application status' });
  }
};

export const getContactMessages = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contact messages' });
  }
};

export const updateContactMessageStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { status } = req.body;

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { status: String(status) },
    });

    res.json(message);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update message status' });
  }
};

export const getAuditLogs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const logs = await prisma.auditLog.findMany({
      include: { user: { select: { id: true, name: true, email: true, role: true } } },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
};

// Generic CRUD endpoints for Admin content management
export const createNotice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, category, date, pinned, departmentId, body } = req.body;
    const notice = await prisma.notice.create({
      data: {
        title: String(title),
        category: String(category),
        date: String(date),
        pinned: Boolean(pinned),
        departmentId: departmentId ? String(departmentId) : null,
        body: String(body),
      },
    });
    await logAudit(req.user?.id || null, 'NOTICE_CREATED', 'Notice', notice.id, { title: String(title) });
    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create notice' });
  }
};

export const deleteNotice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    await prisma.notice.delete({ where: { id } });
    await logAudit(req.user?.id || null, 'NOTICE_DELETED', 'Notice', id);
    res.json({ message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete notice' });
  }
};

export const createEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, category, departmentId, date, time, venue, organizer, description, capacity, imageUrl } = req.body;
    const event = await prisma.event.create({
      data: {
        title: String(title),
        category: String(category),
        departmentId: departmentId ? String(departmentId) : null,
        date: String(date),
        time: String(time),
        venue: String(venue),
        organizer: String(organizer),
        description: String(description),
        capacity: Number(capacity) || 100,
        imageUrl: imageUrl ? String(imageUrl) : null,
      },
    });
    await logAudit(req.user?.id || null, 'EVENT_CREATED', 'Event', event.id, { title: String(title) });
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create event' });
  }
};

export const deleteEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    await prisma.event.delete({ where: { id } });
    await logAudit(req.user?.id || null, 'EVENT_DELETED', 'Event', id);
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete event' });
  }
};
