import { Response } from 'express';
import { prisma } from '../prisma';
import { AuthRequest } from '../middleware/auth';
import { logAudit } from '../middleware/audit';

export const getRooms = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const rooms = await prisma.room.findMany({
      include: {
        bookings: {
          where: { status: 'CONFIRMED' },
          orderBy: { date: 'asc' },
        },
      },
    });

    const parsedRooms = rooms.map((r) => ({
      ...r,
      facilities: typeof r.facilities === 'string' ? JSON.parse(r.facilities) : r.facilities,
    }));

    res.json(parsedRooms);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
};

export const getRoomAvailability = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const date = req.query.date ? String(req.query.date) : undefined;

    const room = await prisma.room.findUnique({ where: { id } });
    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }

    const whereClause: any = { roomId: id, status: 'CONFIRMED' };
    if (date) whereClause.date = date;

    const bookings = await prisma.roomBooking.findMany({
      where: whereClause,
      orderBy: { startTime: 'asc' },
    });

    res.json({
      room: {
        ...room,
        facilities: typeof room.facilities === 'string' ? JSON.parse(room.facilities) : room.facilities,
      },
      bookings,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch room availability' });
  }
};

export const bookRoom = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { date, startTime, endTime, bookedBy, purpose } = req.body;

    if (!date || !startTime || !endTime || !bookedBy || !purpose) {
      res.status(400).json({ error: 'Date, start time, end time, booked by, and purpose are required' });
      return;
    }

    const room = await prisma.room.findUnique({ where: { id } });
    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }

    const bookingDate = String(date);
    const startStr = String(startTime);
    const endStr = String(endTime);

    // Overlap conflict detection
    const existingBookings = await prisma.roomBooking.findMany({
      where: {
        roomId: id,
        date: bookingDate,
        status: 'CONFIRMED',
      },
    });

    const hasOverlap = existingBookings.some((b) => {
      return (startStr < b.endTime && endStr > b.startTime);
    });

    if (hasOverlap) {
      res.status(409).json({
        error: 'Conflict detected: The room is already booked for an overlapping time slot on this date.',
      });
      return;
    }

    const booking = await prisma.roomBooking.create({
      data: {
        roomId: id,
        date: bookingDate,
        startTime: startStr,
        endTime: endStr,
        bookedBy: String(bookedBy),
        purpose: String(purpose),
        userId: req.user?.id || null,
        status: 'CONFIRMED',
      },
    });

    await logAudit(req.user?.id || null, 'ROOM_BOOKED', 'RoomBooking', booking.id, { roomId: id, date: bookingDate, time: `${startStr}-${endStr}` });

    res.status(201).json({ message: 'Room successfully booked', booking });
  } catch (error) {
    console.error('Room booking error:', error);
    res.status(500).json({ error: 'Failed to book room' });
  }
};
