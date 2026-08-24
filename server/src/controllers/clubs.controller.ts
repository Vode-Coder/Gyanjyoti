import { Response } from 'express';
import { prisma } from '../prisma';
import { AuthRequest } from '../middleware/auth';
import { logAudit } from '../middleware/audit';

export const getClubs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const clubs = await prisma.club.findMany({
      include: {
        _count: { select: { applications: true } },
      },
    });
    res.json(clubs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch clubs' });
  }
};

export const getClubById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const club = await prisma.club.findUnique({
      where: { id },
      include: {
        applications: {
          take: 10,
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!club) {
      res.status(404).json({ error: 'Club not found' });
      return;
    }

    res.json(club);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch club details' });
  }
};

export const applyToClub = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { name, email, branch, year, skills, reason } = req.body;

    if (!name || !email || !branch || !year || !reason) {
      res.status(400).json({ error: 'Missing required application fields' });
      return;
    }

    const club = await prisma.club.findUnique({ where: { id } });
    if (!club) {
      res.status(404).json({ error: 'Club not found' });
      return;
    }

    const application = await prisma.clubApplication.create({
      data: {
        clubId: id,
        userId: req.user?.id || null,
        name: String(name),
        email: String(email),
        branch: String(branch),
        year: String(year),
        skills: skills ? String(skills) : '',
        reason: String(reason),
        status: 'PENDING',
      },
    });

    await logAudit(req.user?.id || null, 'CLUB_APPLICATION_SUBMITTED', 'ClubApplication', application.id, { clubId: id, email });

    res.status(201).json({ message: 'Club application submitted successfully', application });
  } catch (error) {
    console.error('Club application error:', error);
    res.status(500).json({ error: 'Failed to submit club application' });
  }
};
