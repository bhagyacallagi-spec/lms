import { Router } from 'express';
import * as courseController from '../controllers/courseController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/', protect, courseController.getCourses);
router.get('/:id', protect, courseController.getCourseById);
router.post('/:id/enroll', protect, courseController.enrollInCourse);

export default router;
