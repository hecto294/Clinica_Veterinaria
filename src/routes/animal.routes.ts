import { Router } from 'express';
import { AnimalController } from '../controllers/animal.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/role.middleware.js';

const router = Router();

// GET - Público
router.get('/', AnimalController.getAll);
router.get('/:id', AnimalController.getById);

// POST - Autenticado
router.post('/', authMiddleware, AnimalController.create);

// PUT - Autenticado
router.put('/:id', authMiddleware, AnimalController.update);

// DELETE - Solo admin
router.delete('/:id', authMiddleware, requireRole('admin'), AnimalController.delete);

export default router;