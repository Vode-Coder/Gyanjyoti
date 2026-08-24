import { Router } from 'express';
import { getNotices } from '../controllers/notices.controller';

const router = Router();

router.get('/', getNotices);

export default router;
