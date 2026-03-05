import { Router } from 'express';
import * as authController from '../controllers/authController';
import { protect } from '../middleware/auth';

const router = Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.get('/me', protect, authController.getMe);

// OAuth routes will be configured in passport config
// router.get('/google', ...);
// router.get('/google/callback', ...);
// router.get('/github', ...);
// router.get('/github/callback', ...);

export default router;
