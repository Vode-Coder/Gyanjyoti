import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getFaculty = async (req: Request, res: Response): Promise<void> => {
  try {
    const { departmentId, search } = req.query;

    const where: any = {};
    if (departmentId) where.departmentId = String(departmentId);
    if (search) {
      where.OR = [
        { name: { contains: String(search) } },
        { designation: { contains: String(search) } },
        { expertise: { contains: String(search) } },
      ];
    }

    const faculty = await prisma.faculty.findMany({
      where,
      include: {
        department: { select: { id: true, name: true, code: true } },
      },
    });

    const parsedFaculty = faculty.map((f) => ({
      ...f,
      expertise: typeof f.expertise === 'string' ? JSON.parse(f.expertise) : f.expertise,
    }));

    res.json(parsedFaculty);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch faculty members' });
  }
};
