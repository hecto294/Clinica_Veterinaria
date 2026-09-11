import { Router } from 'express';
import { UserController } from '../controllers/user.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/role.middleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', requireRole('admin'), UserController.getAll);
router.get('/:id', UserController.getById);
router.delete('/:id', requireRole('admin'), UserController.delete);

export default router;