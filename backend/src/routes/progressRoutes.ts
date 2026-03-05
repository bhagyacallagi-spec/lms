import { Router } from 'express';
import * as progressController from '../controllers/progressController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/course/:courseId', protect, progressController.getCourseProgress);
router.get('/continue', protect, progressController.getContinueLearning);

export default router;
