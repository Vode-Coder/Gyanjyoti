import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getGalleryMedia = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category } = req.query;
    const where: any = {};
    if (category) where.category = String(category);

    const media = await prisma.galleryMedia.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    res.json(media);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch gallery media' });
  }
};
