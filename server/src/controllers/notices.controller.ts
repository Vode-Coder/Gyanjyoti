import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getNotices = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, departmentId, search } = req.query;

    const where: any = {};
    if (category) where.category = String(category);
    if (departmentId) where.departmentId = String(departmentId);
    if (search) {
      where.OR = [
        { title: { contains: String(search) } },
        { body: { contains: String(search) } },
      ];
    }

    const notices = await prisma.notice.findMany({
      where,
      include: {
        department: { select: { id: true, name: true, code: true } },
      },
      orderBy: [{ pinned: 'desc' }, { date: 'desc' }],
    });

    res.json(notices);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch notices' });
  }
};
