import { Router } from 'express';
import { getPlacementDrives, applyToPlacementDrive } from '../controllers/placements.controller';
import { optionalToken } from '../middleware/auth';

const router = Router();

router.get('/', getPlacementDrives);
router.post('/:id/apply', optionalToken, applyToPlacementDrive);

export default router;
