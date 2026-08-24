import { Router } from 'express';
import { getRooms, getRoomAvailability, bookRoom } from '../controllers/rooms.controller';
import { optionalToken } from '../middleware/auth';

const router = Router();

router.get('/', getRooms);
router.get('/:id/availability', getRoomAvailability);
router.post('/:id/book', optionalToken, bookRoom);

export default router;
