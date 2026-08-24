import { Router } from 'express';
import { getClubs, getClubById, applyToClub } from '../controllers/clubs.controller';
import { optionalToken } from '../middleware/auth';

const router = Router();

router.get('/', getClubs);
router.get('/:id', getClubById);
router.post('/:id/apply', optionalToken, applyToClub);

export default router;
