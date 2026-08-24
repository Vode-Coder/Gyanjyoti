import { Router } from 'express';
import { getFaculty } from '../controllers/faculty.controller';

const router = Router();

router.get('/', getFaculty);

export default router;
