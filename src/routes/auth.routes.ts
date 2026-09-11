import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { authLimiter } from '../config/security.js';

const router = Router();

// ✅ Rate limiting estricto en auth
router.post('/register', authLimiter, AuthController.register);
router.post('/login', authLimiter, AuthController.login);

router.get('/me', authMiddleware, AuthController.me);
router.post('/refresh', authMiddleware, AuthController.refresh);
router.post('/logout', authMiddleware, AuthController.logout);

export default router;