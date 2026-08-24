import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const globalSearch = async (req: Request, res: Response): Promise<void> => {
  try {
    const q = String(req.query.q || '').trim();

    if (!q) {
      res.json({ departments: [], events: [], clubs: [], notices: [], books: [], faculty: [] });
      return;
    }

    const [departments, events, clubs, notices, books, faculty] = await Promise.all([
      prisma.department.findMany({
        where: {
          OR: [
            { name: { contains: q } },
            { code: { contains: q } },
            { description: { contains: q } },
          ],
        },
        take: 5,
      }),
      prisma.event.findMany({
        where: {
          OR: [
            { title: { contains: q } },
            { description: { contains: q } },
            { category: { contains: q } },
            { venue: { contains: q } },
          ],
        },
        take: 5,
      }),
      prisma.club.findMany({
        where: {
          OR: [
            { name: { contains: q } },
            { description: { contains: q } },
            { category: { contains: q } },
          ],
        },
        take: 5,
      }),
      prisma.notice.findMany({
        where: {
          OR: [
            { title: { contains: q } },
            { body: { contains: q } },
            { category: { contains: q } },
          ],
        },
        take: 5,
      }),
      prisma.libraryBook.findMany({
        where: {
          OR: [
            { title: { contains: q } },
            { author: { contains: q } },
            { subject: { contains: q } },
          ],
        },
        take: 5,
      }),
      prisma.faculty.findMany({
        where: {
          OR: [
            { name: { contains: q } },
            { designation: { contains: q } },
            { expertise: { contains: q } },
          ],
        },
        take: 5,
      }),
    ]);

    res.json({
      departments,
      events,
      clubs,
      notices,
      books,
      faculty: faculty.map((f) => ({
        ...f,
        expertise: typeof f.expertise === 'string' ? JSON.parse(f.expertise) : f.expertise,
      })),
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Global search failed' });
  }
};
