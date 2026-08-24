import { Router } from 'express';
import { getLibraryBooks, borrowBook, returnBook } from '../controllers/library.controller';
import { optionalToken } from '../middleware/auth';

const router = Router();

router.get('/', getLibraryBooks);
router.post('/:id/borrow', optionalToken, borrowBook);
router.post('/loans/:loanId/return', optionalToken, returnBook);

export default router;
