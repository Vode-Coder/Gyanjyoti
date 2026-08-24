import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const getDepartments = async (req: Request, res: Response): Promise<void> => {
  try {
    const departments = await prisma.department.findMany({
      include: {
        faculty: true,
        labs: true,
        _count: {
          select: {
            events: true,
            notices: true,
          },
        },
      },
    });
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
};

export const getDepartmentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const idParam = String(req.params.id);
    const department = await prisma.department.findFirst({
      where: {
        OR: [{ id: idParam }, { code: idParam.toUpperCase() }],
      },
      include: {
        faculty: true,
        labs: true,
        events: true,
        notices: true,
        alumni: true,
      },
    });

    if (!department) {
      res.status(404).json({ error: 'Department not found' });
      return;
    }

    res.json(department);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch department details' });
  }
};
