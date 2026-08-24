import { Router } from 'express';
import { getGalleryMedia } from '../controllers/gallery.controller';

const router = Router();

router.get('/', getGalleryMedia);

export default router;
