import { Router } from 'express';
import * as lessonController from '../controllers/lessonController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/:id', protect, lessonController.getLessonById);
router.get('/:id/navigation', protect, lessonController.getLessonNavigation);
router.post('/:id/complete', protect, lessonController.markLessonComplete);

export default router;
