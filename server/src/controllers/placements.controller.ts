import { Response } from 'express';
import { prisma } from '../prisma';
import { AuthRequest } from '../middleware/auth';
import { logAudit } from '../middleware/audit';

export const getPlacementDrives = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const drives = await prisma.placementDrive.findMany({
      include: {
        recruiter: true,
        _count: { select: { applications: true } },
      },
      orderBy: { deadline: 'asc' },
    });
    res.json(drives);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch placement drives' });
  }
};

export const applyToPlacementDrive = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { name, email, resumeUrl } = req.body;

    if (!name || !email || !resumeUrl) {
      res.status(400).json({ error: 'Name, email, and resume URL are required' });
      return;
    }

    const drive = await prisma.placementDrive.findUnique({ where: { id } });
    if (!drive) {
      res.status(404).json({ error: 'Placement drive not found' });
      return;
    }

    const application = await prisma.placementApplication.create({
      data: {
        driveId: id,
        userId: req.user?.id || null,
        name: String(name),
        email: String(email),
        resumeUrl: String(resumeUrl),
        status: 'APPLIED',
      },
    });

    await logAudit(req.user?.id || null, 'PLACEMENT_APPLICATION_SUBMITTED', 'PlacementApplication', application.id, { driveId: id, email: String(email) });

    res.status(201).json({ message: 'Successfully applied to placement drive', application });
  } catch (error) {
    res.status(500).json({ error: 'Failed to apply for placement drive' });
  }
};
