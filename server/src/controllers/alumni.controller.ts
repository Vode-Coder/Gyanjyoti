import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getAlumni = async (req: Request, res: Response): Promise<void> => {
  try {
    const alumni = await prisma.alumni.findMany({
      include: { department: { select: { id: true, name: true, code: true } } },
      orderBy: { gradYear: 'desc' },
    });
    res.json(alumni);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch alumni spotlights' });
  }
};
