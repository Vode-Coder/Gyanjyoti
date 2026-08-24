import { Router } from 'express';
import { getEvents, getEventById, registerForEvent } from '../controllers/events.controller';
import { optionalToken } from '../middleware/auth';

const router = Router();

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/:id/register', optionalToken, registerForEvent);

export default router;
