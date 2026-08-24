import { Response } from 'express';
import { prisma } from '../prisma';
import { AuthRequest } from '../middleware/auth';
import { logAudit } from '../middleware/audit';

export const getEvents = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { category, departmentId, search } = req.query;

    const where: any = {};
    if (category) where.category = String(category);
    if (departmentId) where.departmentId = String(departmentId);
    if (search) {
      const searchStr = String(search);
      where.OR = [
        { title: { contains: searchStr } },
        { description: { contains: searchStr } },
        { venue: { contains: searchStr } },
        { organizer: { contains: searchStr } },
      ];
    }

    const events = await prisma.event.findMany({
      where,
      include: {
        department: { select: { id: true, name: true, code: true } },
        _count: { select: { registrations: true } },
      },
      orderBy: { date: 'asc' },
    });

    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch events' });
  }
};

export const getEventById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        department: true,
        registrations: {
          select: { id: true, name: true, email: true, branch: true, year: true, createdAt: true },
        },
        _count: { select: { registrations: true } },
      },
    });

    if (!event) {
      res.status(404).json({ error: 'Event not found' });
      return;
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch event details' });
  }
};

export const registerForEvent = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { name, email, branch, year, phone } = req.body;

    if (!name || !email || !branch || !year || !phone) {
      res.status(400).json({ error: 'All fields (name, email, branch, year, phone) are required' });
      return;
    }

    const event = await prisma.event.findUnique({
      where: { id },
      include: { _count: { select: { registrations: true } } },
    });

    if (!event) {
      res.status(404).json({ error: 'Event not found' });
      return;
    }

    if (event._count.registrations >= event.capacity) {
      res.status(400).json({ error: 'Event has reached maximum capacity' });
      return;
    }

    const userEmail = String(email).toLowerCase();

    // Check duplicate registration
    const existing = await prisma.eventRegistration.findUnique({
      where: {
        eventId_email: {
          eventId: id,
          email: userEmail,
        },
      },
    });

    if (existing) {
      res.status(409).json({ error: 'You are already registered for this event with this email address.' });
      return;
    }

    const registration = await prisma.eventRegistration.create({
      data: {
        eventId: id,
        userId: req.user?.id || null,
        name: String(name),
        email: userEmail,
        branch: String(branch),
        year: String(year),
        phone: String(phone),
      },
    });

    await logAudit(req.user?.id || null, 'EVENT_REGISTERED', 'EventRegistration', registration.id, { eventId: id, email: userEmail });

    res.status(201).json({ message: 'Successfully registered for event', registration });
  } catch (error: any) {
    if (error.code === 'P2002') {
      res.status(409).json({ error: 'You are already registered for this event' });
      return;
    }
    console.error('Event registration error:', error);
    res.status(500).json({ error: 'Failed to complete registration' });
  }
};
