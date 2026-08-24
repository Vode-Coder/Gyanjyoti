import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getAchievements = async (req: Request, res: Response): Promise<void> => {
  try {
    const achievements = await prisma.achievement.findMany({
      orderBy: { date: 'desc' },
    });
    res.json(achievements);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch achievements' });
  }
};
