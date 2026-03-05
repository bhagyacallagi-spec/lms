import { Router } from 'express';
import * as subjectController from '../controllers/subjectController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/:id', protect, subjectController.getSubjectById);
router.get('/:id/progress', protect, subjectController.getSubjectProgress);

export default router;
